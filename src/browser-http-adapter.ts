import { DataSet, DataSetAdapter, IDataModel, } from "@proxtractor/common";
import { HttpAdapter, PrxContainer, Router, TaskPlaybookNode, TaskWorker, WorkerFactory, WorkerOptions, WorkerLoggerService } from "@proxtractor/core";
import * as express from "express";
import * as http from "http";
import { join } from "path"; // Import path module
import { TasksGroup, TasksGroups } from "./interfaces";
import { TaskPayload } from "./payloads";
import { TaskPlayBookPayload, TaskPlayBookPayloadNode } from "./payloads/task-playbook.payload";
import { WorkerPayload } from "./payloads/task-worker.payload";
import { ResponseFactory } from "./utils";

export class BrowserHttpAdapter extends HttpAdapter {
  expressApplication: express.Express;

  constructor(container: PrxContainer) {
    super(container);
    this.expressApplication = express();
  }

  init(): void {
    this.httpServer = http.createServer(this.expressApplication);
    const expressApiRouter = this.bindApiRouter();
    this.expressApplication.use(express.static(join(__dirname, '../dist/web')));
    // Add a route to handle Angular routes and pages
    this.expressApplication.get('/*', (req, res, next) => {
      return req.originalUrl.startsWith('/api') ? expressApiRouter(req, res, next) : res.sendFile(join(__dirname, '../dist/web/index.html'))
    });

    this.expressApplication.use('/api', expressApiRouter)

  }

  bindApiRouter(): express.Router {
    const roote = express.Router();
    roote.get('/groups', (req, res, next) => {
      return ResponseFactory.bind(res).success(this._getRouterGroups())
    })
    roote.use(`/groups${this.container.router.path}`, this.bindApiTasksGroupsRouter());
    roote.use('/workers', this.bindApiWorkersRouter());

    return roote;
  }
  bindApiWorkersRouter(): express.Router {
    const roote = express.Router();
    roote.get('', (req, res, next) => {
      return ResponseFactory.bind(res).success(Array.from(WorkerFactory.getWorkers().values(), w => new WorkerPayload(w)))
    });

    roote.get('/:id', (req, res, next) => {
      const taskWorker: TaskWorker | undefined = WorkerFactory.getWorker(req.params.id);
      if (taskWorker)
        return ResponseFactory.bind(res).success(new WorkerPayload(taskWorker))
      else
        return ResponseFactory.bind(res).error(new Error('Task worker not found'));
    });

    roote.put('/:id', (req, res) => {
      const taskWorker: TaskWorker | undefined = WorkerFactory.getWorker(req.params.id);
      if (taskWorker) {
        taskWorker.stop();
        return ResponseFactory.bind(res).success(new WorkerPayload(taskWorker))
      }
      else
        return ResponseFactory.bind(res).error(new Error('Task worker not found'));
    })

    roote.get('/:id/log', (req, res) => {


      const taskWorker: TaskWorker | undefined = WorkerFactory.getWorker(req.params.id);
      if (taskWorker) {
        res.setHeader('Content-Type', 'text/event-stream');
        res.setHeader('Cache-Control', 'no-cache');
        res.setHeader('Connection', 'keep-alive');
        res.flushHeaders();

        if (taskWorker.logger instanceof WorkerLoggerService) {
          taskWorker.logger.getBuffer().subscribe(log => {
            res.write(`data: ${JSON.stringify(log)}\n\n`);
          });
        }
      }
      else
        return ResponseFactory.bind(res).error(new Error('Task worker not found'));

    });

    roote.get('/:id/data', (req, res) => {
      const taskWorker: TaskWorker | undefined = WorkerFactory.getWorker(req.params.id);
      if (taskWorker) {
        if (taskWorker.dataSetAdapter) {
          if (taskWorker.template.dataset && taskWorker.template.dataset.length > 0)
            taskWorker.dataSetAdapter.getDataset(taskWorker.template.dataset).then(dataset => {
              dataset?.get().then((dataModel:any) => {
                return ResponseFactory.bind(res).success(Array.from(dataModel as Array<IDataModel>,e=>e.serialize()));
              }).catch(e => ResponseFactory.bind(res).error(e))
            }).catch(e => ResponseFactory.bind(res).error(e));
          else return ResponseFactory.bind(res).error(new Error('Task worker dataset not found'));
        } else return ResponseFactory.bind(res).error(new Error('Task worker dataset adapter not found'));
      }
      else return ResponseFactory.bind(res).error(new Error('Task worker not found'));
    })

    return roote;
  }

  /**@todo here */
  bindApiTasksGroupsRouter(router?: Router): express.Router {
    const roote = express.Router();

    router = router || this.container.router;
    roote.get('', (req, res) => {
      return ResponseFactory.bind(res).success(this._getRouterGroups(router!));
    });
    for (let [path, taskContainer] of router.tasks) {
      roote.use(path, this.bindTaskRoute(router, path))
    }
    for (let [path, child] of router.children) {
      roote.use(path, this.bindApiTasksGroupsRouter(child));
    }

    return roote;
  }

  bindTaskWorkersRoute(router: Router, path: string): express.Router {
    const roote = express.Router();
    roote.get('', (req, res, next) => {
      return ResponseFactory.bind(res).success(Array.from(router.getTaskWorkers(path), w => new WorkerPayload(w)));
    });

    roote.post('', (req, res, next) => {
      const worker: TaskWorker = router.getEngine().createWorker(router.getTask(path).metatype, { logger: new WorkerLoggerService(), timeout: { action: 'idle', amout: 45 } });
      worker.start();
      return ResponseFactory.bind(res).success(new WorkerPayload(worker));
    });

    return roote;
  }

  bindTaskDataRoute(router: Router, path: string): express.Router {
    const roote = express.Router();
    roote.get('', (req, res, next) => {
      try {
        const dataSetAdapter: DataSetAdapter<DataSet> = router.module.get(DataSetAdapter)?.injector.resolve<DataSetAdapter<DataSet<IDataModel>>>()!;
        const taskTemplate = router.getTaskTemplate(path)!;

        dataSetAdapter.getDataset(taskTemplate.dataset!).then(dataset => {
          dataset?.get().then((data: any) => {
            return ResponseFactory.bind(res).success(Array.from(data, (e: any) => JSON.parse(e.toString())))
          })
        }).catch(error => {
          return ResponseFactory.bind(res).error(error)
        });
      } catch (error) {
        return res.status(500).json({ error: error.message });
      }

    });


    return roote;
  }

  bindTaskRoute(router: Router, path: string): express.Router {
    const roote = express.Router();
    roote.get('', (req, res, next) => {
      const taskContainer = router.getTask(path);
      const taskTemplate = router.getTaskTemplate(path)!;
      const payload: TaskPayload = {
        id: taskContainer.id,
        className: taskContainer.metadata.ctr.name,
        title: taskTemplate.metadata.get('title') || '',
        description: taskTemplate.metadata.get('description') || '',
        version: taskTemplate.metadata.get('version') || '',
        image: taskTemplate.metadata.get('image') || '',
        bucketName: taskTemplate.bucket,
        dataSetName: taskTemplate.dataset,
        path: router.obsolutePath.concat(path)
      }
      return ResponseFactory.bind(res).success(payload);
    });

    roote.use('/workers', this.bindTaskWorkersRoute(router, path));
    roote.use('/data', this.bindTaskDataRoute(router, path));

    roote.get('/readme', (req, res, next) => {
      return res.status(200).json(router.getTaskReadMe(path));
    });

    roote.get('/schema/input', (req, res) => {
      return ResponseFactory.bind(res).success(router.getTaskInputDataSchema(path));
    });

    roote.get('/schema/output', (req, res) => {
      return ResponseFactory.bind(res).success(router.getTaskOutputDataSchema(path));
    });

    roote.get('/queries', (req, res) => {
      return ResponseFactory.bind(res).success(router.getTaskQueries(path));
    });

    roote.get('/playbook', (req, res) => {
      const taskPlayBook = router.getTaskPlaybook(path)!;
      const resolvePlaybookNode = (node: TaskPlaybookNode): TaskPlayBookPayloadNode => {
        return {
          label: node.bindings.get('label')?.value,
          args: Array.from(node.bindings.values(), e => ({ key: e.property.toString(), value: e.value.toString() })).filter(e => e.key !== 'label'),
          scope: Array.from(node.children.values(), resolvePlaybookNode),
          type: node.type as any
        }
      }
      const payload: TaskPlayBookPayload = Array.from(taskPlayBook.values(), resolvePlaybookNode)
      return ResponseFactory.bind(res).success(payload);
    });
    return roote;
  }

  private _validateTaskRunRequest(req: express.Request) {
    // TODO: Add validation logic here
    return true;
  }

  private _parseTaskRunRequest(req: express.Request): WorkerOptions {
    return {
    } as any;
  }

  private _getRouterGroups(router?: Router): TasksGroup {
    const tasks: Record<string, TaskPayload> = {};
    const taskMaps: TasksGroups = {};
    router = router || this.container.router;
    Array.from(router.tasks.keys()).forEach(path => {
      const taskContainer = router!.findTask(path)!;
      const taskTemplate = router!.getTaskTemplate(path)!;
      tasks[path] = {
        id: taskContainer.id,
        path: router!.obsolutePath.concat(path),
        className: taskContainer.metadata.ctr.name,
        title: taskTemplate.metadata.get('title')?.trim() || '',
        description: taskTemplate.metadata.get('description')?.trim() || '',
        version: taskTemplate.metadata.get('version')?.trim() || '',
        image: taskTemplate.metadata.get('image')?.trim() || '',
        bucketName: taskTemplate.bucket,
        dataSetName: taskTemplate.dataset
      };
    })

    Array.from(router!.children.keys()).forEach(path => {
      taskMaps[path] = this._getRouterGroups(router!.children.get(path)!);
    })

    return {
      id: router!.module.id,
      path: router!.obsolutePath,
      tasks: tasks,
      children: taskMaps
    };
  }

}


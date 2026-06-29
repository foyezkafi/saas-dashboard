import React, { useState } from 'react';
import {
  Plus,
  Trash2,
  CheckSquare,
  Square,
  Clock,
  User,
  AlertCircle,
  Trello,
  Layers,
  ChevronRight,
  ChevronLeft,
  Briefcase
} from 'lucide-react';
import { ProjectTask, ViewId } from '../../types';

interface ProjectViewsProps {
  view: ViewId;
  tasks: ProjectTask[];
  onAddTask: (task: ProjectTask) => void;
  onUpdateTaskStatus: (id: string, newStatus: ProjectTask['status']) => void;
  onDeleteTask: (id: string) => void;
  onViewChange: (view: ViewId) => void;
}

export default function ProjectViews({
  view,
  tasks,
  onAddTask,
  onUpdateTaskStatus,
  onDeleteTask,
  onViewChange,
}: ProjectViewsProps) {
  // Add task form local state
  const [taskForm, setTaskForm] = useState({
    title: '',
    description: '',
    priority: 'Medium' as ProjectTask['priority'],
    assigneeName: 'Sophia Loren',
    dueDate: '2026-06-30'
  });

  const [selectedTask, setSelectedTask] = useState<ProjectTask>(tasks[0]);

  const handleTaskSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!taskForm.title) return;

    onAddTask({
      id: `TSK-${Math.floor(Math.random() * 900) + 100}`,
      title: taskForm.title,
      description: taskForm.description || 'General development and implementation support for corporate platform components.',
      priority: taskForm.priority,
      status: 'Todo',
      assignee: {
        name: taskForm.assigneeName,
        avatar: taskForm.assigneeName === 'Sophia Loren'
          ? 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=60'
          : 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=60'
      },
      dueDate: taskForm.dueDate
    });

    setTaskForm({
      title: '',
      description: '',
      priority: 'Medium',
      assigneeName: 'Sophia Loren',
      dueDate: '2026-06-30'
    });

    onViewChange('pm-board-view');
  };

  const getPriorityStyle = (priority: ProjectTask['priority']) => {
    switch (priority) {
      case 'High':
        return 'bg-rose-50 text-rose-700 border-rose-100';
      case 'Medium':
        return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Low':
        return 'bg-slate-100 text-slate-600 border-slate-200';
    }
  };

  switch (view) {
    case 'pm-create-new':
      return (
        <div className="max-w-xl mx-auto bg-white rounded-2xl border border-slate-200 shadow-sm p-6 mt-4">
          <div className="border-b border-slate-100 pb-4 mb-6">
            <h2 className="text-md font-bold text-slate-900 font-sans">Create Project Task</h2>
            <p className="text-xs text-slate-400 font-medium">Add task cards to the interactive project board</p>
          </div>
          <form onSubmit={handleTaskSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Task Title</label>
              <input
                type="text"
                required
                placeholder="e.g. Audit checkout security permissions"
                value={taskForm.title}
                onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Due Date</label>
              <input
                type="date"
                value={taskForm.dueDate}
                onChange={(e) => setTaskForm({ ...taskForm, dueDate: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Assignee</label>
                <select
                  value={taskForm.assigneeName}
                  onChange={(e) => setTaskForm({ ...taskForm, assigneeName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                >
                  <option value="Sophia Loren">Sophia Loren (QA)</option>
                  <option value="Marcus Aurelius">Marcus Aurelius (Developer)</option>
                  <option value="Al Pacino">Al Pacino (Audit Manager)</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Priority</label>
                <select
                  value={taskForm.priority}
                  onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value as ProjectTask['priority'] })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
                >
                  <option value="High">High Priority</option>
                  <option value="Medium">Medium Priority</option>
                  <option value="Low">Low Priority</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-bold text-slate-500 uppercase mb-1">Description</label>
              <textarea
                rows={3}
                placeholder="Detail key performance indicators..."
                value={taskForm.description}
                onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-lg text-xs"
              />
            </div>

            <button
              type="submit"
              className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-semibold text-xs mt-4"
            >
              Commit Task
            </button>
          </form>
        </div>
      );

    case 'pm-list-view':
      return (
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mt-4 overflow-hidden">
          <div className="p-6 border-b border-slate-100">
            <h2 className="text-lg font-bold text-slate-900">Project List View</h2>
            <p className="text-xs text-slate-500">Chronological task audits, status logs, and assignee assignments</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 text-[11px] font-bold text-slate-500 uppercase border-b border-slate-100">
                  <th className="py-3 px-6">Task Description</th>
                  <th className="py-3 px-6">Assignee</th>
                  <th className="py-3 px-6">Priority</th>
                  <th className="py-3 px-6">Due Date</th>
                  <th className="py-3 px-6">Status</th>
                  <th className="py-3 px-6 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {tasks.map((t) => (
                  <tr key={t.id} className="hover:bg-slate-50/50">
                    <td className="py-4 px-6">
                      <p className="font-semibold text-slate-900">{t.title}</p>
                      <p className="text-[10px] text-slate-400 font-mono">{t.id}</p>
                    </td>
                    <td className="py-4 px-6 flex items-center gap-2.5">
                      <img src={t.assignee.avatar} className="w-7 h-7 rounded-full object-cover" alt="" />
                      <span className="text-xs text-slate-700 font-medium">{t.assignee.name}</span>
                    </td>
                    <td className="py-4 px-6">
                      <span className={`px-2 py-0.5 text-[10px] font-semibold border rounded-full ${getPriorityStyle(t.priority)}`}>
                        {t.priority}
                      </span>
                    </td>
                    <td className="py-4 px-6 font-mono text-xs text-slate-500">{t.dueDate}</td>
                    <td className="py-4 px-6">
                      <span className="px-2 py-0.5 text-xs font-semibold bg-indigo-50 text-indigo-700 rounded-full">
                        {t.status}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-right">
                      <button
                        onClick={() => {
                          setSelectedTask(t);
                          onViewChange('pm-details');
                        }}
                        className="text-xs font-semibold text-indigo-600 hover:underline"
                      >
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case 'pm-card-view':
      return (
        <div className="space-y-4 mt-4">
          <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Project Cards</h2>
              <p className="text-xs text-slate-500">Vibrant task layout overview</p>
            </div>
            <button
              onClick={() => onViewChange('pm-create-new')}
              className="px-3.5 py-1.5 text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg flex items-center gap-1"
            >
              <Plus className="w-4 h-4" /> Add Task
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {tasks.map((t) => (
              <div key={t.id} className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm space-y-4 hover:shadow transition-all">
                <div className="flex justify-between items-start">
                  <span className={`px-2 py-0.5 text-[9px] uppercase font-extrabold border rounded-md ${getPriorityStyle(t.priority)}`}>
                    {t.priority}
                  </span>
                  <span className="text-[10px] font-mono text-slate-400 font-bold">{t.id}</span>
                </div>
                <div>
                  <h4 className="text-xs font-bold text-slate-900">{t.title}</h4>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-2 leading-relaxed">{t.description}</p>
                </div>
                <div className="pt-3 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img src={t.assignee.avatar} className="w-6 h-6 rounded-full object-cover" alt="" />
                    <span className="text-[10px] font-semibold text-slate-600">{t.assignee.name}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {t.dueDate}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      );

    case 'pm-board-view':
      const columns: ProjectTask['status'][] = ['Todo', 'In Progress', 'Review', 'Done'];
      return (
        <div className="space-y-6 mt-4">
          <div className="border-b border-slate-100 pb-3 flex justify-between items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-900">Interactive Kanban Board</h2>
              <p className="text-xs text-slate-500">Click arrow controls on tasks to seamlessly shift them across categories</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 overflow-x-auto pb-4">
            {columns.map((col) => {
              const colTasks = tasks.filter((t) => t.status === col);
              return (
                <div key={col} className="bg-slate-50 rounded-2xl p-4 border border-slate-100 min-w-[240px] flex flex-col h-[520px]">
                  <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-200/60">
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${
                        col === 'Todo' ? 'bg-slate-400' : col === 'In Progress' ? 'bg-indigo-500' : col === 'Review' ? 'bg-amber-500' : 'bg-emerald-500'
                      }`} />
                      <h3 className="text-xs font-bold text-slate-800 uppercase tracking-wider">{col}</h3>
                    </div>
                    <span className="px-2 py-0.5 text-[10px] font-bold text-slate-500 bg-white border border-slate-200 rounded-full font-mono">
                      {colTasks.length}
                    </span>
                  </div>

                  <div className="space-y-3 flex-1 overflow-y-auto pr-1">
                    {colTasks.map((t) => (
                      <div key={t.id} className="bg-white border border-slate-200 rounded-xl p-4 shadow-sm hover:shadow transition-all space-y-3">
                        <div className="flex justify-between items-start">
                          <span className={`px-1.5 py-0.5 text-[9px] uppercase font-bold border rounded ${getPriorityStyle(t.priority)}`}>
                            {t.priority}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">{t.id}</span>
                        </div>
                        <h4 className="text-xs font-bold text-slate-900 leading-normal">{t.title}</h4>

                        <div className="flex items-center justify-between pt-2 border-t border-slate-50">
                          <div className="flex items-center gap-1.5">
                            <img src={t.assignee.avatar} className="w-5.5 h-5.5 rounded-full object-cover" alt="" />
                            <span className="text-[9px] font-semibold text-slate-500">{t.assignee.name.split(' ')[0]}</span>
                          </div>
                          {/* Shift Controls */}
                          <div className="flex gap-1">
                            {col !== 'Todo' && (
                              <button
                                onClick={() => {
                                  const prevMap: Record<string, ProjectTask['status']> = { 'In Progress': 'Todo', 'Review': 'In Progress', 'Done': 'Review' };
                                  onUpdateTaskStatus(t.id, prevMap[col]);
                                }}
                                className="p-1 rounded bg-slate-50 hover:bg-slate-100 border border-slate-200"
                                title="Move Back"
                              >
                                <ChevronLeft className="w-3.5 h-3.5 text-slate-600" />
                              </button>
                            )}
                            {col !== 'Done' && (
                              <button
                                onClick={() => {
                                  const nextMap: Record<string, ProjectTask['status']> = { 'Todo': 'In Progress', 'In Progress': 'Review', 'Review': 'Done' };
                                  onUpdateTaskStatus(t.id, nextMap[col]);
                                }}
                                className="p-1 rounded bg-slate-50 hover:bg-slate-100 border border-slate-200"
                                title="Move Forward"
                              >
                                <ChevronRight className="w-3.5 h-3.5 text-slate-600" />
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'pm-todo-list':
      return (
        <div className="max-w-xl mx-auto bg-white border border-slate-200 rounded-2xl shadow-sm p-6 mt-4">
          <div className="border-b border-slate-100 pb-3 mb-4">
            <h2 className="text-md font-bold text-slate-900">Task To-Do Tracker</h2>
            <p className="text-xs text-slate-500">Quick interactive checkboxes for checking off task lists</p>
          </div>

          <div className="space-y-3.5">
            {tasks.map((t) => {
              const isDone = t.status === 'Done';
              return (
                <div
                  key={t.id}
                  onClick={() => onUpdateTaskStatus(t.id, isDone ? 'Todo' : 'Done')}
                  className="p-3.5 border border-slate-100 rounded-xl flex items-center gap-3 cursor-pointer hover:bg-slate-50/50 transition-colors"
                >
                  {isDone ? (
                    <CheckSquare className="w-5 h-5 text-indigo-600 flex-shrink-0" />
                  ) : (
                    <Square className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  )}
                  <div>
                    <p className={`text-xs font-bold text-slate-900 ${isDone ? 'line-through text-slate-400' : ''}`}>
                      {t.title}
                    </p>
                    <p className="text-[10px] text-slate-400 font-mono mt-0.5">Due: {t.dueDate}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      );

    case 'pm-details':
      return (
        <div className="max-w-2xl mx-auto bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mt-4 text-xs space-y-6">
          <div className="border-b border-slate-100 pb-4">
            <span className="text-[9px] font-bold text-indigo-600 uppercase tracking-widest bg-indigo-50 px-2.5 py-1 rounded">
              Active Project Detail
            </span>
            <h2 className="text-md font-bold text-slate-900 mt-3">{selectedTask.title}</h2>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div>
              <span className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Assigned Stakeholder</span>
              <div className="flex items-center gap-2">
                <img src={selectedTask.assignee.avatar} className="w-8 h-8 rounded-full object-cover" alt="" />
                <span className="font-semibold text-slate-800">{selectedTask.assignee.name}</span>
              </div>
            </div>
            <div>
              <span className="block text-[10px] text-slate-400 font-bold uppercase mb-1">Closing Target Timeline</span>
              <p className="font-semibold text-slate-800 font-mono mt-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-slate-400" /> {selectedTask.dueDate}
              </p>
            </div>
          </div>

          <div className="space-y-2 pt-4 border-t border-slate-100">
            <h4 className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Scope and Guidelines</h4>
            <p className="text-slate-600 leading-relaxed text-xs">
              {selectedTask.description}
            </p>
          </div>
        </div>
      );

    default:
      return null;
  }
}

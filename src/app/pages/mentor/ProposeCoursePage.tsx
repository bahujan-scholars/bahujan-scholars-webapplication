import { DashboardLayout } from '@/app/components/DashboardLayout';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOpen, ChevronRight, Plus, X, Save, Send, AlertCircle
} from 'lucide-react';
import { toast } from 'sonner';

type CourseCategory = 'graduate-school' | 'research-skills' | 'funding' | 'career' | 'writing' | 'other';
type CourseLevel = 'Beginner' | 'Intermediate' | 'Advanced';
type CourseType = 'Self-Paced' | 'Instructor-Led' | 'Hybrid';

interface Module {
  id: string;
  title: string;
  description: string;
  estimatedHours: number;
}

export default function ProposeCoursePage() {
  const navigate = useNavigate();
  const [saving, setSaving] = useState(false);
  
  // Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<CourseCategory>('graduate-school');
  const [level, setLevel] = useState<CourseLevel>('Beginner');
  const [type, setType] = useState<CourseType>('Self-Paced');
  const [discipline, setDiscipline] = useState('');
  const [objectives, setObjectives] = useState('');
  const [targetAudience, setTargetAudience] = useState('');
  const [prerequisites, setPrerequisites] = useState('');
  const [estimatedDuration, setEstimatedDuration] = useState('');
  const [rationale, setRationale] = useState('');
  
  // Modules
  const [modules, setModules] = useState<Module[]>([]);
  const [showModuleModal, setShowModuleModal] = useState(false);
  const [currentModule, setCurrentModule] = useState<Module | null>(null);
  const [moduleTitle, setModuleTitle] = useState('');
  const [moduleDescription, setModuleDescription] = useState('');
  const [moduleHours, setModuleHours] = useState('');

  const handleAddModule = () => {
    if (!moduleTitle.trim()) {
      toast.error('Please enter a module title');
      return;
    }

    const newModule: Module = {
      id: currentModule?.id || `mod-${Date.now()}`,
      title: moduleTitle,
      description: moduleDescription,
      estimatedHours: parseFloat(moduleHours) || 0
    };

    if (currentModule) {
      setModules(modules.map(m => m.id === currentModule.id ? newModule : m));
      toast.success('Module updated');
    } else {
      setModules([...modules, newModule]);
      toast.success('Module added');
    }

    resetModuleForm();
    setShowModuleModal(false);
  };

  const handleEditModule = (module: Module) => {
    setCurrentModule(module);
    setModuleTitle(module.title);
    setModuleDescription(module.description);
    setModuleHours(module.estimatedHours.toString());
    setShowModuleModal(true);
  };

  const handleDeleteModule = (moduleId: string) => {
    if (confirm('Delete this module?')) {
      setModules(modules.filter(m => m.id !== moduleId));
      toast.success('Module deleted');
    }
  };

  const resetModuleForm = () => {
    setCurrentModule(null);
    setModuleTitle('');
    setModuleDescription('');
    setModuleHours('');
  };

  const handleSaveDraft = () => {
    if (!title.trim()) {
      toast.error('Please enter a course title');
      return;
    }

    setSaving(true);
    setTimeout(() => {
      toast.success('Course proposal saved as draft');
      setSaving(false);
      navigate('/mentor/courses');
    }, 1000);
  };

  const handleSubmitProposal = () => {
    // Validation
    if (!title.trim()) {
      toast.error('Please enter a course title');
      return;
    }
    if (!description.trim()) {
      toast.error('Please enter a course description');
      return;
    }
    if (!rationale.trim()) {
      toast.error('Please explain why you want to create this course');
      return;
    }
    if (modules.length === 0) {
      toast.error('Please add at least one module');
      return;
    }

    setSaving(true);
    setTimeout(() => {
      toast.success('Course proposal submitted successfully! Admins will review it soon.');
      setSaving(false);
      navigate('/mentor/courses');
    }, 1000);
  };

  const totalHours = modules.reduce((sum, m) => sum + m.estimatedHours, 0);

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-6">
          <button
            onClick={() => navigate('/mentor/courses')}
            className="flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4 font-medium"
          >
            <ChevronRight className="w-4 h-4 rotate-180" />
            Back to My Courses
          </button>
          
          <div className="flex items-center gap-3 mb-2">
            <div className="p-3 bg-blue-100 rounded-lg">
              <BookOpen className="w-8 h-8 text-blue-900" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Propose a New Course</h1>
              <p className="text-gray-600 mt-1">Submit a course proposal for admin review and approval</p>
            </div>
          </div>
        </div>

        {/* Info Banner */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-blue-900 mb-1">About Course Proposals</h3>
            <p className="text-sm text-blue-800">
              Your course proposal will be reviewed by administrators before being approved for the platform. 
              Please provide detailed information to help them understand your vision. You can save drafts and return later.
            </p>
          </div>
        </div>

        {/* Main Form */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Course Information</h2>
          
          <div className="space-y-6">
            {/* Course Title */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Course Title <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., PhD Application Essentials"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Course Description <span className="text-red-600">*</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Provide a clear overview of what this course covers"
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Category, Level, Type Grid */}
            <div className="grid md:grid-cols-3 gap-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Category <span className="text-red-600">*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as CourseCategory)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="graduate-school">Graduate School</option>
                  <option value="research-skills">Research Skills</option>
                  <option value="funding">Funding & Fellowships</option>
                  <option value="career">Career Development</option>
                  <option value="writing">Academic Writing</option>
                  <option value="other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Level <span className="text-red-600">*</span>
                </label>
                <select
                  value={level}
                  onChange={(e) => setLevel(e.target.value as CourseLevel)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Beginner">Beginner</option>
                  <option value="Intermediate">Intermediate</option>
                  <option value="Advanced">Advanced</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Type <span className="text-red-600">*</span>
                </label>
                <select
                  value={type}
                  onChange={(e) => setType(e.target.value as CourseType)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                >
                  <option value="Self-Paced">Self-Paced</option>
                  <option value="Instructor-Led">Instructor-Led</option>
                  <option value="Hybrid">Hybrid</option>
                </select>
              </div>
            </div>

            {/* Discipline */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Discipline / Field
              </label>
              <input
                type="text"
                value={discipline}
                onChange={(e) => setDiscipline(e.target.value)}
                placeholder="e.g., Social Sciences, Computer Science, Economics"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Learning Objectives */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Learning Objectives
              </label>
              <textarea
                value={objectives}
                onChange={(e) => setObjectives(e.target.value)}
                placeholder="What will students learn from this course? List key outcomes..."
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">List 3-5 specific learning outcomes</p>
            </div>

            {/* Target Audience */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Target Audience
              </label>
              <textarea
                value={targetAudience}
                onChange={(e) => setTargetAudience(e.target.value)}
                placeholder="Who is this course designed for?"
                rows={2}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Prerequisites */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Prerequisites
              </label>
              <textarea
                value={prerequisites}
                onChange={(e) => setPrerequisites(e.target.value)}
                placeholder="What background knowledge or skills are required?"
                rows={2}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            {/* Estimated Duration */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Estimated Total Duration (hours)
              </label>
              <input
                type="text"
                value={estimatedDuration}
                onChange={(e) => setEstimatedDuration(e.target.value)}
                placeholder="e.g., 12"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              {totalHours > 0 && (
                <p className="text-xs text-gray-500 mt-1">
                  Based on modules: {totalHours} hours
                </p>
              )}
            </div>

            {/* Rationale */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Course Rationale <span className="text-red-600">*</span>
              </label>
              <textarea
                value={rationale}
                onChange={(e) => setRationale(e.target.value)}
                placeholder="Why do you want to create this course? How will it benefit Bahujan Scholars?"
                rows={4}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                Explain the need for this course and how it aligns with the platform's mission
              </p>
            </div>
          </div>
        </div>

        {/* Course Modules */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-8 mb-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Course Modules</h2>
              <p className="text-sm text-gray-600 mt-1">
                Break down the course into logical learning modules <span className="text-red-600">*</span>
              </p>
            </div>
            <button
              onClick={() => {
                resetModuleForm();
                setShowModuleModal(true);
              }}
              className="flex items-center gap-2 px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 font-medium"
            >
              <Plus className="w-4 h-4" />
              Add Module
            </button>
          </div>

          {modules.length === 0 ? (
            <div className="text-center py-12 border-2 border-dashed border-gray-300 rounded-lg">
              <BookOpen className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600 mb-4">No modules added yet</p>
              <button
                onClick={() => {
                  resetModuleForm();
                  setShowModuleModal(true);
                }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 font-medium"
              >
                <Plus className="w-4 h-4" />
                Add First Module
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              {modules.map((module, index) => (
                <div
                  key={module.id}
                  className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition-colors"
                >
                  <div className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-8 h-8 bg-blue-900 text-white rounded-lg font-bold text-sm flex-shrink-0">
                      {index + 1}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-900 mb-1">{module.title}</h3>
                      {module.description && (
                        <p className="text-sm text-gray-600 mb-2">{module.description}</p>
                      )}
                      <p className="text-xs text-gray-500">
                        Estimated: {module.estimatedHours} {module.estimatedHours === 1 ? 'hour' : 'hours'}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleEditModule(module)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteModule(module.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {modules.length > 0 && (
            <div className="mt-4 pt-4 border-t border-gray-200 flex items-center justify-between">
              <p className="text-sm font-semibold text-gray-700">
                Total: {modules.length} {modules.length === 1 ? 'module' : 'modules'}, {totalHours} hours
              </p>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-6 flex items-center justify-between">
          <button
            onClick={() => navigate('/mentor/courses')}
            className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
          >
            Cancel
          </button>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSaveDraft}
              disabled={saving}
              className="flex items-center gap-2 px-6 py-3 border-2 border-blue-900 text-blue-900 rounded-lg hover:bg-blue-50 font-medium disabled:opacity-50"
            >
              <Save className="w-4 h-4" />
              Save Draft
            </button>
            <button
              onClick={handleSubmitProposal}
              disabled={saving}
              className="flex items-center gap-2 px-6 py-3 bg-blue-900 text-white rounded-lg hover:bg-blue-800 font-medium disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              Submit for Review
            </button>
          </div>
        </div>

        {/* Module Modal */}
        {showModuleModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-xl shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
                <h3 className="text-xl font-bold text-gray-900">
                  {currentModule ? 'Edit Module' : 'Add Module'}
                </h3>
                <button
                  onClick={() => {
                    setShowModuleModal(false);
                    resetModuleForm();
                  }}
                  className="p-2 hover:bg-gray-100 rounded-lg"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Module Title <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    value={moduleTitle}
                    onChange={(e) => setModuleTitle(e.target.value)}
                    placeholder="e.g., Introduction to Research Design"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Module Description
                  </label>
                  <textarea
                    value={moduleDescription}
                    onChange={(e) => setModuleDescription(e.target.value)}
                    placeholder="Brief overview of this module's content"
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Estimated Hours
                  </label>
                  <input
                    type="number"
                    value={moduleHours}
                    onChange={(e) => setModuleHours(e.target.value)}
                    placeholder="e.g., 3"
                    min="0"
                    step="0.5"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="border-t border-gray-200 px-6 py-4 flex items-center justify-end gap-3">
                <button
                  onClick={() => {
                    setShowModuleModal(false);
                    resetModuleForm();
                  }}
                  className="px-4 py-2 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddModule}
                  className="px-4 py-2 bg-blue-900 text-white rounded-lg hover:bg-blue-800 font-medium"
                >
                  {currentModule ? 'Update Module' : 'Add Module'}
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

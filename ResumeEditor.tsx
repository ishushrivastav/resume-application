
import React, { useState } from 'react';
import { ResumeData, Experience, Education, SkillGroup, Project, Certification, Language } from '../types';
import { Plus, Trash2, Sparkles, ChevronDown, ChevronUp, Briefcase, GraduationCap, User, Wrench, FolderGit2, Award, Languages } from 'lucide-react';
import { optimizeResumeSection } from '../services/geminiService';

interface ResumeEditorProps {
  data: ResumeData;
  onChange: (data: ResumeData) => void;
}

const ResumeEditor: React.FC<ResumeEditorProps> = ({ data, onChange }) => {
  const [activeSection, setActiveSection] = useState<string>('personal');
  const [optimizingIds, setOptimizingIds] = useState<Set<string>>(new Set());

  const updateField = (field: keyof ResumeData, value: any) => {
    onChange({ ...data, [field]: value });
  };

  const handleOptimize = async (text: string, type: 'summary' | 'experience' | 'project', id?: string) => {
    const loadingId = id || 'summary';
    setOptimizingIds(prev => new Set(prev).add(loadingId));
    try {
      const optimized = await optimizeResumeSection(text, type);
      
      if (type === 'summary') {
        updateField('summary', optimized);
      } else if (type === 'experience' && id) {
        const newExp = data.experience.map(exp => 
          exp.id === id ? { ...exp, description: optimized } : exp
        );
        updateField('experience', newExp);
      } else if (type === 'project' && id) {
        const newProj = data.projects.map(proj => 
          proj.id === id ? { ...proj, description: optimized } : proj
        );
        updateField('projects', newProj);
      }
    } catch (error) {
      alert("Failed to optimize. Please check your API Key or try again.");
    } finally {
      setOptimizingIds(prev => {
        const newSet = new Set(prev);
        newSet.delete(loadingId);
        return newSet;
      });
    }
  };

  // Generic Helper for Array Fields
  const addItem = <T extends { id: string }>(field: keyof ResumeData, newItem: T) => {
    updateField(field, [...(data[field] as any[]), newItem]);
  };

  const removeItem = (field: keyof ResumeData, id: string) => {
    updateField(field, (data[field] as any[]).filter(item => item.id !== id));
  };

  const updateItem = (field: keyof ResumeData, id: string, key: string, value: any) => {
    updateField(field, (data[field] as any[]).map(item => 
      item.id === id ? { ...item, [key]: value } : item
    ));
  };

  const SectionHeader = ({ id, title, icon: Icon }: { id: string, title: string, icon: any }) => (
    <button
      onClick={() => setActiveSection(activeSection === id ? '' : id)}
      className={`w-full flex items-center justify-between p-4 bg-white border-b ${activeSection === id ? 'border-blue-500 bg-blue-50 text-blue-700' : 'border-gray-200 hover:bg-gray-50'}`}
    >
      <div className="flex items-center gap-3">
        <Icon size={20} />
        <span className="font-medium">{title}</span>
      </div>
      {activeSection === id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
    </button>
  );

  return (
    <div className="bg-white border-r border-gray-200 h-full overflow-y-auto flex flex-col">
      <div className="p-6 border-b border-gray-200 bg-gray-50">
        <h2 className="text-xl font-bold text-gray-800">Editor</h2>
        <p className="text-sm text-gray-500">Customize your professional profile</p>
      </div>

      {/* Personal Details */}
      <SectionHeader id="personal" title="Personal Information" icon={User} />
      {activeSection === 'personal' && (
        <div className="p-6 space-y-4 animate-fadeIn">
          <div className="grid grid-cols-1 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input type="text" value={data.fullName} onChange={(e) => updateField('fullName', e.target.value)} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" placeholder="John Doe" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input type="email" value={data.email} onChange={(e) => updateField('email', e.target.value)} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input type="text" value={data.phone} onChange={(e) => updateField('phone', e.target.value)} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Location</label>
              <input type="text" value={data.location} onChange={(e) => updateField('location', e.target.value)} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">LinkedIn (URL)</label>
                <input type="text" value={data.linkedin} onChange={(e) => updateField('linkedin', e.target.value)} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Website</label>
                <input type="text" value={data.website} onChange={(e) => updateField('website', e.target.value)} className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none" />
              </div>
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-gray-700">Professional Summary</label>
                <button 
                  onClick={() => handleOptimize(data.summary, 'summary')}
                  disabled={optimizingIds.has('summary') || !data.summary}
                  className="text-xs flex items-center gap-1 text-blue-600 hover:text-blue-800 disabled:opacity-50"
                >
                  <Sparkles size={12} />
                  {optimizingIds.has('summary') ? 'Optimizing...' : 'AI Optimize'}
                </button>
              </div>
              <textarea 
                value={data.summary} 
                onChange={(e) => updateField('summary', e.target.value)} 
                rows={4}
                className="w-full p-2 border rounded focus:ring-2 focus:ring-blue-500 outline-none"
                placeholder="Briefly describe your professional background..."
              />
            </div>
          </div>
        </div>
      )}

      {/* Experience */}
      <SectionHeader id="experience" title="Experience" icon={Briefcase} />
      {activeSection === 'experience' && (
        <div className="p-6 space-y-6 animate-fadeIn bg-gray-50/50">
          {data.experience.map((exp) => (
            <div key={exp.id} className="bg-white p-4 rounded-lg border shadow-sm relative group">
              <button onClick={() => removeItem('experience', exp.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <Trash2 size={16} />
              </button>
              <div className="grid grid-cols-1 gap-3">
                <div className="grid grid-cols-2 gap-3">
                  <input 
                    type="text" 
                    placeholder="Company Name"
                    value={exp.company} 
                    onChange={(e) => updateItem('experience', exp.id, 'company', e.target.value)} 
                    className="p-2 border rounded text-sm font-medium"
                  />
                  <input 
                    type="text" 
                    placeholder="Job Title"
                    value={exp.position} 
                    onChange={(e) => updateItem('experience', exp.id, 'position', e.target.value)} 
                    className="p-2 border rounded text-sm"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <input 
                    type="text" 
                    placeholder="Start Date"
                    value={exp.startDate} 
                    onChange={(e) => updateItem('experience', exp.id, 'startDate', e.target.value)} 
                    className="p-2 border rounded"
                  />
                  <div className="flex items-center gap-2">
                     <input 
                      type="text" 
                      placeholder="End Date"
                      value={exp.endDate} 
                      disabled={exp.current}
                      onChange={(e) => updateItem('experience', exp.id, 'endDate', e.target.value)} 
                      className="p-2 border rounded w-full disabled:bg-gray-100"
                    />
                    <label className="flex items-center gap-1 whitespace-nowrap text-xs text-gray-600 cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={exp.current} 
                        onChange={(e) => updateItem('experience', exp.id, 'current', e.target.checked)} 
                      />
                      Current
                    </label>
                  </div>
                </div>
                <div className="relative">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-medium text-gray-500">Description (Bullet points)</label>
                     <button 
                      onClick={() => handleOptimize(exp.description, 'experience', exp.id)}
                      disabled={optimizingIds.has(exp.id) || !exp.description}
                      className="text-xs flex items-center gap-1 text-blue-600 hover:text-blue-800 disabled:opacity-50"
                    >
                      <Sparkles size={12} />
                      {optimizingIds.has(exp.id) ? 'Optimizing...' : 'AI Optimize'}
                    </button>
                  </div>
                  <textarea 
                    value={exp.description} 
                    onChange={(e) => updateItem('experience', exp.id, 'description', e.target.value)} 
                    rows={4}
                    className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                    placeholder="• Achieved X by doing Y..."
                  />
                </div>
              </div>
            </div>
          ))}
          <button 
            onClick={() => addItem('experience', { id: Math.random().toString(36).substr(2, 9), company: '', position: '', startDate: '', endDate: '', current: false, description: '' })}
            className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2 font-medium text-sm"
          >
            <Plus size={16} /> Add Experience
          </button>
        </div>
      )}

      {/* Education */}
      <SectionHeader id="education" title="Education" icon={GraduationCap} />
      {activeSection === 'education' && (
        <div className="p-6 space-y-6 animate-fadeIn bg-gray-50/50">
          {data.education.map((edu) => (
            <div key={edu.id} className="bg-white p-4 rounded-lg border shadow-sm relative group">
              <button onClick={() => removeItem('education', edu.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <Trash2 size={16} />
              </button>
              <div className="grid grid-cols-1 gap-3">
                <input 
                  type="text" 
                  placeholder="School / University"
                  value={edu.school} 
                  onChange={(e) => updateItem('education', edu.id, 'school', e.target.value)} 
                  className="p-2 border rounded text-sm font-medium"
                />
                <div className="grid grid-cols-2 gap-3">
                   <input 
                    type="text" 
                    placeholder="Degree (e.g. BS)"
                    value={edu.degree} 
                    onChange={(e) => updateItem('education', edu.id, 'degree', e.target.value)} 
                    className="p-2 border rounded text-sm"
                  />
                   <input 
                    type="text" 
                    placeholder="Field of Study"
                    value={edu.field} 
                    onChange={(e) => updateItem('education', edu.id, 'field', e.target.value)} 
                    className="p-2 border rounded text-sm"
                  />
                </div>
                 <div className="grid grid-cols-2 gap-3">
                   <input 
                    type="text" 
                    placeholder="Graduation Date"
                    value={edu.graduationDate} 
                    onChange={(e) => updateItem('education', edu.id, 'graduationDate', e.target.value)} 
                    className="p-2 border rounded text-sm"
                  />
                   <input 
                    type="text" 
                    placeholder="Location"
                    value={edu.location} 
                    onChange={(e) => updateItem('education', edu.id, 'location', e.target.value)} 
                    className="p-2 border rounded text-sm"
                  />
                </div>
              </div>
            </div>
          ))}
          <button 
             onClick={() => addItem('education', { id: Math.random().toString(36).substr(2, 9), school: '', degree: '', field: '', graduationDate: '', location: '' })}
             className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2 font-medium text-sm"
          >
            <Plus size={16} /> Add Education
          </button>
        </div>
      )}

       {/* Skills */}
      <SectionHeader id="skills" title="Technical Skills" icon={Wrench} />
      {activeSection === 'skills' && (
        <div className="p-6 space-y-6 animate-fadeIn bg-gray-50/50">
          {data.skills.map((skill) => (
            <div key={skill.id} className="bg-white p-4 rounded-lg border shadow-sm relative group">
               <button onClick={() => removeItem('skills', skill.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <Trash2 size={16} />
              </button>
              <div className="space-y-2">
                <input 
                  type="text" 
                  placeholder="Category (e.g. Languages & Databases)"
                  value={skill.category} 
                  onChange={(e) => updateItem('skills', skill.id, 'category', e.target.value)} 
                  className="w-full p-2 border rounded text-sm font-bold text-gray-700"
                />
                <textarea
                  placeholder="Items (e.g. Python, SQL, React.js)"
                  value={skill.items}
                  onChange={(e) => updateItem('skills', skill.id, 'items', e.target.value)}
                  className="w-full p-2 border rounded text-sm"
                  rows={2}
                />
              </div>
            </div>
          ))}
          <button 
             onClick={() => addItem('skills', { id: Math.random().toString(36).substr(2, 9), category: '', items: '' })}
             className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2 font-medium text-sm"
          >
            <Plus size={16} /> Add Skill Category
          </button>
        </div>
      )}

      {/* Projects */}
      <SectionHeader id="projects" title="Projects" icon={FolderGit2} />
      {activeSection === 'projects' && (
        <div className="p-6 space-y-6 animate-fadeIn bg-gray-50/50">
          {data.projects.map((proj) => (
            <div key={proj.id} className="bg-white p-4 rounded-lg border shadow-sm relative group">
              <button onClick={() => removeItem('projects', proj.id)} className="absolute top-2 right-2 text-gray-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                <Trash2 size={16} />
              </button>
              <div className="space-y-3">
                <input 
                  type="text" 
                  placeholder="Project Name"
                  value={proj.name} 
                  onChange={(e) => updateItem('projects', proj.id, 'name', e.target.value)} 
                  className="w-full p-2 border rounded text-sm font-medium"
                />
                <input 
                  type="text" 
                  placeholder="Technologies Used (e.g. React, Node.js)"
                  value={proj.technologies} 
                  onChange={(e) => updateItem('projects', proj.id, 'technologies', e.target.value)} 
                  className="w-full p-2 border rounded text-sm"
                />
                <input 
                  type="text" 
                  placeholder="Project Link (Optional)"
                  value={proj.link} 
                  onChange={(e) => updateItem('projects', proj.id, 'link', e.target.value)} 
                  className="w-full p-2 border rounded text-sm"
                />
                <div className="relative">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-medium text-gray-500">Description</label>
                     <button 
                      onClick={() => handleOptimize(proj.description, 'project', proj.id)}
                      disabled={optimizingIds.has(proj.id) || !proj.description}
                      className="text-xs flex items-center gap-1 text-blue-600 hover:text-blue-800 disabled:opacity-50"
                    >
                      <Sparkles size={12} />
                      {optimizingIds.has(proj.id) ? 'Optimizing...' : 'AI Optimize'}
                    </button>
                  </div>
                  <textarea 
                    value={proj.description} 
                    onChange={(e) => updateItem('projects', proj.id, 'description', e.target.value)} 
                    rows={3}
                    className="w-full p-2 border rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>
            </div>
          ))}
          <button 
             onClick={() => addItem('projects', { id: Math.random().toString(36).substr(2, 9), name: '', description: '', technologies: '', link: '' })}
             className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2 font-medium text-sm"
          >
            <Plus size={16} /> Add Project
          </button>
        </div>
      )}

      {/* Certifications */}
      <SectionHeader id="certifications" title="Certifications" icon={Award} />
      {activeSection === 'certifications' && (
        <div className="p-6 space-y-4 animate-fadeIn bg-gray-50/50">
          {data.certifications.map((cert) => (
            <div key={cert.id} className="bg-white p-4 rounded-lg border shadow-sm relative group flex items-start gap-3">
              <div className="flex-1 space-y-2">
                <input 
                  type="text" 
                  placeholder="Certification Name"
                  value={cert.name} 
                  onChange={(e) => updateItem('certifications', cert.id, 'name', e.target.value)} 
                  className="w-full p-2 border rounded text-sm font-medium"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input 
                    type="text" 
                    placeholder="Issuer"
                    value={cert.issuer} 
                    onChange={(e) => updateItem('certifications', cert.id, 'issuer', e.target.value)} 
                    className="w-full p-2 border rounded text-sm"
                  />
                  <input 
                    type="text" 
                    placeholder="Year"
                    value={cert.date} 
                    onChange={(e) => updateItem('certifications', cert.id, 'date', e.target.value)} 
                    className="w-full p-2 border rounded text-sm"
                  />
                </div>
              </div>
              <button onClick={() => removeItem('certifications', cert.id)} className="text-gray-400 hover:text-red-500 p-1">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
           <button 
             onClick={() => addItem('certifications', { id: Math.random().toString(36).substr(2, 9), name: '', issuer: '', date: '' })}
             className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2 font-medium text-sm"
          >
            <Plus size={16} /> Add Certification
          </button>
        </div>
      )}

      {/* Languages */}
      <SectionHeader id="languages" title="Languages" icon={Languages} />
      {activeSection === 'languages' && (
        <div className="p-6 space-y-4 animate-fadeIn bg-gray-50/50">
           {data.languages.map((lang) => (
            <div key={lang.id} className="bg-white p-4 rounded-lg border shadow-sm relative group flex items-center gap-3">
              <div className="flex-1 grid grid-cols-2 gap-3">
                 <input 
                  type="text" 
                  placeholder="Language"
                  value={lang.language} 
                  onChange={(e) => updateItem('languages', lang.id, 'language', e.target.value)} 
                  className="w-full p-2 border rounded text-sm font-medium"
                />
                 <input 
                  type="text" 
                  placeholder="Proficiency (e.g. Native)"
                  value={lang.proficiency} 
                  onChange={(e) => updateItem('languages', lang.id, 'proficiency', e.target.value)} 
                  className="w-full p-2 border rounded text-sm"
                />
              </div>
              <button onClick={() => removeItem('languages', lang.id)} className="text-gray-400 hover:text-red-500 p-1">
                <Trash2 size={16} />
              </button>
            </div>
           ))}
           <button 
             onClick={() => addItem('languages', { id: Math.random().toString(36).substr(2, 9), language: '', proficiency: '' })}
             className="w-full py-2 border-2 border-dashed border-gray-300 rounded-lg text-gray-500 hover:border-blue-500 hover:text-blue-600 transition-colors flex items-center justify-center gap-2 font-medium text-sm"
          >
            <Plus size={16} /> Add Language
          </button>
        </div>
      )}
      
      <div className="flex-1 bg-gray-50"></div>
    </div>
  );
};

export default ResumeEditor;

import React from 'react';
import { ResumeData, TemplateType } from '../types';

interface ResumePreviewProps {
  data: ResumeData;
  template: TemplateType;
}

export const ResumePreview: React.FC<ResumePreviewProps> = ({ data, template }) => {
  
  // Helper for line breaks in description
  const renderDescription = (text: string) => {
    if (!text) return null;
    return text.split('\n').map((line, i) => (
      <div key={i} className="mb-1">{line}</div>
    ));
  };

  // --- Template: Classic ---
  if (template === 'classic') {
    return (
      <div className="bg-white w-full h-full p-10 shadow-lg text-black font-serif leading-relaxed" id="resume-preview">
        <div className="border-b-2 border-gray-900 pb-4 mb-6 text-center">
          <h1 className="text-3xl font-bold uppercase tracking-wider mb-2">{data.fullName}</h1>
          <div className="text-sm flex flex-wrap justify-center gap-x-3 text-gray-800">
            {data.phone && <span>{data.phone}</span>}
            {data.phone && data.email && <span>•</span>}
            {data.email && <span>{data.email}</span>}
            {data.email && data.linkedin && <span>•</span>}
            {data.linkedin && <span>{data.linkedin.replace(/^https?:\/\//, '')}</span>}
            {data.linkedin && data.location && <span>•</span>}
            {data.location && <span>{data.location}</span>}
          </div>
        </div>

        {data.summary && (
          <div className="mb-6">
             <h2 className="text-base font-bold uppercase border-b border-gray-400 mb-2 pb-1">Professional Summary</h2>
             <p className="text-sm text-justify">{data.summary}</p>
          </div>
        )}

        {data.experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-base font-bold uppercase border-b border-gray-400 mb-3 pb-1">Experience</h2>
            <div className="space-y-4">
              {data.experience.map(exp => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline">
                    <h3 className="font-bold text-base">{exp.company}</h3>
                    <span className="text-sm text-gray-800">
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <div className="text-sm font-bold italic text-gray-700 mb-1">{exp.position}</div>
                  <div className="text-sm pl-2">
                    {renderDescription(exp.description)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {data.projects.length > 0 && (
          <div className="mb-6">
             <h2 className="text-base font-bold uppercase border-b border-gray-400 mb-3 pb-1">Projects</h2>
             <div className="space-y-3">
               {data.projects.map(proj => (
                 <div key={proj.id}>
                   <div className="flex justify-between items-baseline">
                      <h3 className="font-bold text-sm">
                        {proj.name} 
                        {proj.technologies && <span className="font-normal italic text-gray-700"> — {proj.technologies}</span>}
                      </h3>
                      {proj.link && <span className="text-xs text-blue-800 underline">{proj.link.replace(/^https?:\/\//, '')}</span>}
                   </div>
                   <div className="text-sm pl-2 mt-1">
                     {renderDescription(proj.description)}
                   </div>
                 </div>
               ))}
             </div>
          </div>
        )}

        {data.education.length > 0 && (
          <div className="mb-6">
             <h2 className="text-base font-bold uppercase border-b border-gray-400 mb-3 pb-1">Education</h2>
             <div className="space-y-2">
               {data.education.map(edu => (
                 <div key={edu.id} className="flex justify-between">
                   <div>
                     <h3 className="font-bold text-sm">{edu.school}</h3>
                     <div className="text-sm italic">{edu.degree} in {edu.field}</div>
                   </div>
                   <div className="text-right text-sm">
                     <div>{edu.location}</div>
                     <div>{edu.graduationDate}</div>
                   </div>
                 </div>
               ))}
             </div>
          </div>
        )}

        {data.skills.length > 0 && (
           <div className="mb-6">
            <h2 className="text-base font-bold uppercase border-b border-gray-400 mb-2 pb-1">Technical Skills</h2>
            <div className="text-sm space-y-1">
              {data.skills.map(s => (
                <div key={s.id} className="flex">
                  <span className="font-bold w-40 flex-shrink-0">{s.category}:</span>
                  <span>{s.items}</span>
                </div>
              ))}
            </div>
           </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          {data.certifications.length > 0 && (
            <div>
              <h2 className="text-base font-bold uppercase border-b border-gray-400 mb-2 pb-1">Certifications</h2>
              <ul className="text-sm list-disc ml-4">
                {data.certifications.map(cert => (
                  <li key={cert.id}>
                    <span className="font-semibold">{cert.name}</span> - {cert.issuer} ({cert.date})
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          {data.languages.length > 0 && (
            <div>
              <h2 className="text-base font-bold uppercase border-b border-gray-400 mb-2 pb-1">Languages</h2>
              <ul className="text-sm list-disc ml-4">
                {data.languages.map(lang => (
                  <li key={lang.id}>
                    <span className="font-semibold">{lang.language}</span>: {lang.proficiency}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    );
  }

  // --- Template: Modern ---
  if (template === 'modern') {
    return (
      <div className="bg-white w-full h-full shadow-lg text-gray-800 font-sans flex flex-col" id="resume-preview">
        {/* Header */}
        <div className="bg-slate-900 text-white p-10">
          <h1 className="text-4xl font-bold mb-2 tracking-tight">{data.fullName}</h1>
          {data.summary && <p className="text-slate-300 text-sm max-w-2xl leading-relaxed mb-4">{data.summary}</p>}
          <div className="text-slate-400 text-xs flex flex-wrap gap-x-6 gap-y-1 border-t border-slate-700 pt-4">
             {data.email && <span className="flex items-center gap-1">✉ {data.email}</span>}
             {data.phone && <span className="flex items-center gap-1">📞 {data.phone}</span>}
             {data.location && <span className="flex items-center gap-1">📍 {data.location}</span>}
             {data.linkedin && <span className="flex items-center gap-1">🔗 {data.linkedin.replace(/^https?:\/\//, '')}</span>}
             {data.website && <span className="flex items-center gap-1">🌐 {data.website.replace(/^https?:\/\//, '')}</span>}
          </div>
        </div>

        <div className="flex flex-1">
          {/* Main Column */}
          <div className="flex-1 p-8 space-y-6">
            {data.experience.length > 0 && (
              <section>
                <h3 className="text-sm font-bold uppercase tracking-widest text-blue-900 mb-4 border-b-2 border-blue-100 pb-1">Experience</h3>
                <div className="space-y-5">
                  {data.experience.map(exp => (
                    <div key={exp.id}>
                      <div className="flex justify-between items-baseline mb-1">
                        <h4 className="font-bold text-lg text-gray-900">{exp.position}</h4>
                        <span className="text-xs font-semibold text-blue-600 bg-blue-50 px-2 py-0.5 rounded">
                           {exp.startDate} — {exp.current ? 'Present' : exp.endDate}
                        </span>
                      </div>
                      <div className="text-sm font-medium text-gray-600 mb-2">{exp.company}</div>
                      <div className="text-sm text-gray-600 leading-relaxed pl-1">
                         {renderDescription(exp.description)}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {data.projects.length > 0 && (
               <section>
                <h3 className="text-sm font-bold uppercase tracking-widest text-blue-900 mb-4 border-b-2 border-blue-100 pb-1">Key Projects</h3>
                <div className="space-y-4">
                  {data.projects.map(proj => (
                    <div key={proj.id}>
                       <div className="flex justify-between items-baseline">
                         <h4 className="font-bold text-gray-900">{proj.name}</h4>
                         {proj.link && <span className="text-xs text-blue-500">{proj.link.replace(/^https?:\/\//, '')}</span>}
                       </div>
                       {proj.technologies && <div className="text-xs text-blue-800 font-medium mb-1">{proj.technologies}</div>}
                       <div className="text-sm text-gray-600 pl-1">
                         {renderDescription(proj.description)}
                       </div>
                    </div>
                  ))}
                </div>
               </section>
            )}
          </div>

          {/* Side Column */}
          <div className="w-64 bg-slate-50 p-8 border-l border-slate-100 space-y-8">
             {data.skills.length > 0 && (
               <section>
                 <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Technical Skills</h3>
                 <div className="space-y-3">
                    {data.skills.map(skill => (
                      <div key={skill.id}>
                        <div className="text-xs font-bold text-slate-700 mb-1">{skill.category}</div>
                        <div className="text-xs text-slate-600 leading-relaxed">
                          {skill.items}
                        </div>
                      </div>
                    ))}
                 </div>
               </section>
             )}

             {data.education.length > 0 && (
              <section>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Education</h3>
                <div className="space-y-4">
                  {data.education.map(edu => (
                    <div key={edu.id}>
                      <div className="font-bold text-sm text-slate-800">{edu.school}</div>
                      <div className="text-xs text-slate-600">{edu.degree}</div>
                      <div className="text-xs text-slate-500 italic">{edu.field}</div>
                      <div className="text-xs text-slate-400 mt-1">{edu.graduationDate}</div>
                    </div>
                  ))}
                </div>
              </section>
             )}

             {(data.certifications.length > 0 || data.languages.length > 0) && (
               <section>
                 <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4">Additional</h3>
                 <div className="space-y-4">
                    {data.certifications.length > 0 && (
                      <div>
                        <div className="text-xs font-bold text-slate-400 mb-1">Certifications</div>
                        <ul className="space-y-1">
                          {data.certifications.map(c => (
                            <li key={c.id} className="text-xs text-slate-600">• {c.name}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {data.languages.length > 0 && (
                      <div>
                         <div className="text-xs font-bold text-slate-400 mb-1">Languages</div>
                         <ul className="space-y-1">
                          {data.languages.map(l => (
                            <li key={l.id} className="text-xs text-slate-600 flex justify-between">
                              <span>{l.language}</span>
                              <span className="text-slate-400">{l.proficiency}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                 </div>
               </section>
             )}
          </div>
        </div>
      </div>
    );
  }

  // --- Template: Professional (Left Sidebar) ---
  if (template === 'professional') {
    return (
      <div className="bg-white w-full h-full shadow-lg text-gray-800 font-sans flex flex-row" id="resume-preview">
        {/* Sidebar (Left) */}
        <div className="w-[32%] bg-slate-800 text-white p-8 space-y-8 flex-shrink-0">
           {/* Contact */}
           <div className="space-y-3 text-sm text-slate-300">
             {data.email && <div className="break-all">✉ {data.email}</div>}
             {data.phone && <div>📞 {data.phone}</div>}
             {data.location && <div>📍 {data.location}</div>}
             {data.linkedin && <div className="break-all">🔗 {data.linkedin.replace(/^https?:\/\//, '')}</div>}
             {data.website && <div className="break-all">🌐 {data.website.replace(/^https?:\/\//, '')}</div>}
           </div>

           {/* Education */}
           {data.education.length > 0 && (
              <section>
                <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-slate-600 pb-2 mb-4">Education</h3>
                <div className="space-y-5">
                  {data.education.map(edu => (
                    <div key={edu.id}>
                      <div className="font-bold text-white text-sm">{edu.school}</div>
                      <div className="text-xs text-slate-400">{edu.degree}, {edu.field}</div>
                      <div className="text-xs text-slate-500 mt-1">{edu.graduationDate}</div>
                      {edu.location && <div className="text-xs text-slate-500">{edu.location}</div>}
                    </div>
                  ))}
                </div>
              </section>
           )}

           {/* Skills */}
           {data.skills.length > 0 && (
               <section>
                 <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-slate-600 pb-2 mb-4">Skills</h3>
                 <div className="space-y-4">
                    {data.skills.map(skill => (
                      <div key={skill.id}>
                        <div className="text-xs font-bold text-slate-300 mb-1">{skill.category}</div>
                        <div className="text-xs text-slate-400 leading-relaxed">
                          {skill.items}
                        </div>
                      </div>
                    ))}
                 </div>
               </section>
           )}

           {/* Additional */}
           {(data.certifications.length > 0 || data.languages.length > 0) && (
              <section>
                 <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-slate-600 pb-2 mb-4">Additional</h3>
                 <div className="space-y-4">
                   {data.certifications.length > 0 && (
                     <div>
                       <div className="text-xs font-bold text-slate-500 mb-1">Certifications</div>
                       <ul className="space-y-1">
                         {data.certifications.map(c => (
                           <li key={c.id} className="text-xs text-slate-400">• {c.name}</li>
                         ))}
                       </ul>
                     </div>
                   )}
                   {data.languages.length > 0 && (
                     <div>
                        <div className="text-xs font-bold text-slate-500 mb-1">Languages</div>
                        <ul className="space-y-1">
                         {data.languages.map(l => (
                           <li key={l.id} className="text-xs text-slate-400 flex justify-between">
                             <span>{l.language}</span>
                             <span className="text-slate-500">{l.proficiency}</span>
                           </li>
                         ))}
                       </ul>
                     </div>
                   )}
                 </div>
              </section>
           )}
        </div>

        {/* Main Content (Right) */}
        <div className="flex-1 p-10 space-y-8 bg-white">
          <header>
             <h1 className="text-5xl font-bold text-slate-800 mb-4 tracking-tight leading-none">{data.fullName}</h1>
             {data.summary && <p className="text-gray-600 leading-relaxed text-sm">{data.summary}</p>}
          </header>

          {data.experience.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-slate-800"></span> Experience
              </h2>
              <div className="space-y-8 border-l-2 border-slate-100 ml-3 pl-6">
                {data.experience.map(exp => (
                  <div key={exp.id} className="relative">
                    <span className="absolute -left-[31px] top-1.5 w-3 h-3 rounded-full bg-slate-300 border-2 border-white"></span>
                    <div className="flex flex-col sm:flex-row sm:justify-between sm:items-baseline mb-1">
                      <h3 className="text-lg font-bold text-gray-800">{exp.position}</h3>
                      <span className="text-xs font-medium text-slate-500">{exp.startDate} – {exp.current ? 'Present' : exp.endDate}</span>
                    </div>
                    <div className="text-sm font-semibold text-blue-600 mb-2">{exp.company}</div>
                    <div className="text-sm text-gray-600 leading-relaxed">
                       {renderDescription(exp.description)}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {data.projects.length > 0 && (
            <section>
              <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                <span className="w-8 h-1 bg-slate-800"></span> Projects
              </h2>
              <div className="grid grid-cols-1 gap-6">
                {data.projects.map(proj => (
                  <div key={proj.id} className="bg-slate-50 p-4 rounded-lg border border-slate-100">
                     <div className="flex justify-between items-start mb-2">
                       <div>
                         <h3 className="font-bold text-gray-900">{proj.name}</h3>
                         <div className="text-xs text-blue-600 font-medium">{proj.technologies}</div>
                       </div>
                       {proj.link && <a href={`https://${proj.link}`} className="text-xs text-gray-400 hover:text-blue-600">Link ↗</a>}
                     </div>
                     <div className="text-sm text-gray-600">
                        {renderDescription(proj.description)}
                     </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    )
  }

  // --- Template: Creative ---
  if (template === 'creative') {
    return (
      <div className="bg-white w-full h-full shadow-lg text-gray-800 font-sans flex flex-col" id="resume-preview">
         {/* Creative Header */}
         <div className="bg-indigo-600 text-white p-12 text-center relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-indigo-800"></div>
            <h1 className="text-5xl font-black uppercase tracking-tight mb-4 relative z-10">{data.fullName}</h1>
            <div className="flex justify-center gap-4 text-xs font-medium tracking-wider uppercase text-indigo-100 relative z-10 flex-wrap">
               {data.email && <span>{data.email}</span>}
               {data.phone && <span>| {data.phone}</span>}
               {data.location && <span>| {data.location}</span>}
               {data.linkedin && <span>| {data.linkedin.replace(/^https?:\/\//, '')}</span>}
            </div>
            {data.summary && (
              <div className="mt-8 max-w-2xl mx-auto relative z-10">
                 <p className="text-sm leading-relaxed text-indigo-50 font-light italic opacity-90">"{data.summary}"</p>
              </div>
            )}
            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500 rounded-full opacity-50"></div>
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-indigo-500 rounded-full opacity-50"></div>
         </div>

         <div className="p-10 grid grid-cols-12 gap-8 flex-1">
            {/* Left Col */}
            <div className="col-span-12 md:col-span-8 space-y-8">
               {data.experience.length > 0 && (
                 <section>
                    <h2 className="text-sm font-black uppercase tracking-widest text-indigo-600 mb-6 border-b-2 border-indigo-100 pb-2">Experience</h2>
                    <div className="space-y-8">
                       {data.experience.map(exp => (
                         <div key={exp.id}>
                            <div className="flex justify-between items-center mb-1">
                              <h3 className="font-bold text-lg text-gray-900">{exp.position}</h3>
                              <span className="text-xs font-bold text-indigo-500 bg-indigo-50 px-3 py-1 rounded-full">{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</span>
                            </div>
                            <div className="text-sm font-semibold text-gray-500 mb-3">{exp.company}</div>
                            <div className="text-sm text-gray-600 leading-relaxed border-l-2 border-indigo-100 pl-4">
                               {renderDescription(exp.description)}
                            </div>
                         </div>
                       ))}
                    </div>
                 </section>
               )}

               {data.projects.length > 0 && (
                  <section>
                    <h2 className="text-sm font-black uppercase tracking-widest text-indigo-600 mb-6 border-b-2 border-indigo-100 pb-2">Projects</h2>
                    <div className="grid grid-cols-1 gap-6">
                       {data.projects.map(proj => (
                         <div key={proj.id} className="bg-gray-50 p-5 rounded-xl border border-gray-100 hover:border-indigo-200 transition-colors">
                            <h3 className="font-bold text-gray-900 mb-1">{proj.name}</h3>
                            <div className="text-xs text-indigo-500 font-medium mb-3">{proj.technologies}</div>
                            <div className="text-sm text-gray-600">
                               {renderDescription(proj.description)}
                            </div>
                         </div>
                       ))}
                    </div>
                  </section>
               )}
            </div>

            {/* Right Col */}
            <div className="col-span-12 md:col-span-4 space-y-8">
               {data.education.length > 0 && (
                  <section>
                     <h2 className="text-sm font-black uppercase tracking-widest text-indigo-600 mb-6 border-b-2 border-indigo-100 pb-2">Education</h2>
                     <div className="space-y-4">
                        {data.education.map(edu => (
                          <div key={edu.id} className="bg-indigo-50 p-4 rounded-lg">
                             <div className="font-bold text-sm text-gray-900">{edu.school}</div>
                             <div className="text-xs text-indigo-800 font-medium">{edu.degree}</div>
                             <div className="text-xs text-gray-500 mt-1">{edu.graduationDate}</div>
                          </div>
                        ))}
                     </div>
                  </section>
               )}

               {data.skills.length > 0 && (
                 <section>
                    <h2 className="text-sm font-black uppercase tracking-widest text-indigo-600 mb-6 border-b-2 border-indigo-100 pb-2">Skills</h2>
                    <div className="space-y-4">
                       {data.skills.map(skill => (
                         <div key={skill.id}>
                            <div className="text-xs font-bold text-gray-900 mb-2">{skill.category}</div>
                            <div className="flex flex-wrap gap-2">
                               {skill.items.split(',').map((item, i) => (
                                 <span key={i} className="text-[10px] uppercase font-bold text-gray-500 bg-gray-100 px-2 py-1 rounded border border-gray-200">
                                   {item.trim()}
                                 </span>
                               ))}
                            </div>
                         </div>
                       ))}
                    </div>
                 </section>
               )}
               
               {(data.certifications.length > 0 || data.languages.length > 0) && (
                  <section>
                     <h2 className="text-sm font-black uppercase tracking-widest text-indigo-600 mb-6 border-b-2 border-indigo-100 pb-2">Extras</h2>
                     <div className="space-y-6">
                        {data.certifications.length > 0 && (
                           <div>
                              <div className="text-xs font-bold text-gray-400 mb-2 uppercase">Certifications</div>
                              <ul className="space-y-2">
                                 {data.certifications.map(c => (
                                    <li key={c.id} className="text-xs font-medium text-gray-700 bg-gray-50 p-2 rounded border-l-2 border-indigo-400">
                                       {c.name}
                                    </li>
                                 ))}
                              </ul>
                           </div>
                        )}
                        {data.languages.length > 0 && (
                           <div>
                              <div className="text-xs font-bold text-gray-400 mb-2 uppercase">Languages</div>
                              <ul className="space-y-2">
                                 {data.languages.map(l => (
                                    <li key={l.id} className="flex justify-between text-xs text-gray-700 border-b border-gray-100 pb-1">
                                       <span className="font-medium">{l.language}</span>
                                       <span className="text-indigo-500">{l.proficiency}</span>
                                    </li>
                                 ))}
                              </ul>
                           </div>
                        )}
                     </div>
                  </section>
               )}
            </div>
         </div>
      </div>
    );
  }

  // --- Template: Minimalist (Default Fallback) ---
  return (
    <div className="bg-white w-full h-full p-12 shadow-lg text-gray-900 font-sans" id="resume-preview">
      <header className="mb-10">
         <h1 className="text-4xl font-light tracking-tight mb-2">{data.fullName}</h1>
         <div className="text-sm text-gray-500 flex flex-wrap gap-4">
            {data.email && <span>{data.email}</span>}
            {data.phone && <span>{data.phone}</span>}
            {data.location && <span>{data.location}</span>}
            {data.linkedin && <span>{data.linkedin.replace(/^https?:\/\//, '')}</span>}
         </div>
      </header>

      <div className="space-y-8">
         {data.summary && (
           <section>
              <p className="text-sm leading-7 text-gray-600 max-w-3xl">{data.summary}</p>
           </section>
         )}

         {data.experience.length > 0 && (
           <section>
             <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6">Experience</h2>
             <div className="space-y-6">
               {data.experience.map(exp => (
                 <div key={exp.id} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-3 text-sm text-gray-400 font-mono">
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </div>
                    <div className="md:col-span-9">
                       <h3 className="font-medium text-gray-900">{exp.company}</h3>
                       <div className="text-sm text-gray-500 mb-2">{exp.position}</div>
                       <div className="text-sm leading-relaxed text-gray-600">
                          {renderDescription(exp.description)}
                       </div>
                    </div>
                 </div>
               ))}
             </div>
           </section>
         )}

         {data.projects.length > 0 && (
           <section>
             <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 pt-4">Projects</h2>
             <div className="space-y-6">
               {data.projects.map(proj => (
                 <div key={proj.id} className="grid grid-cols-1 md:grid-cols-12 gap-4">
                    <div className="md:col-span-3 text-sm text-gray-400">
                       {proj.link && <a href={proj.link.startsWith('http') ? proj.link : `https://${proj.link}`} target="_blank" rel="noreferrer" className="hover:underline break-all">{proj.link.replace(/^https?:\/\//, '')}</a>}
                    </div>
                    <div className="md:col-span-9">
                       <h3 className="font-medium text-gray-900">{proj.name}</h3>
                       <div className="text-xs font-mono text-gray-500 mb-2">{proj.technologies}</div>
                       <div className="text-sm leading-relaxed text-gray-600">
                          {renderDescription(proj.description)}
                       </div>
                    </div>
                 </div>
               ))}
             </div>
           </section>
         )}
         
         <div className="grid grid-cols-1 md:grid-cols-2 gap-10 pt-4">
           {data.education.length > 0 && (
             <section>
                <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Education</h2>
                <div className="space-y-4">
                   {data.education.map(edu => (
                      <div key={edu.id}>
                         <div className="text-sm font-medium text-gray-900">{edu.school}</div>
                         <div className="text-sm text-gray-600">{edu.degree}, {edu.field}</div>
                         <div className="text-xs text-gray-400 mt-1">{edu.graduationDate}</div>
                      </div>
                   ))}
                </div>
             </section>
           )}

           {data.skills.length > 0 && (
              <section>
                 <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4">Skills</h2>
                 <div className="space-y-3">
                    {data.skills.map(s => (
                      <div key={s.id} className="text-sm">
                        <span className="font-medium text-gray-800">{s.category}</span>
                        <p className="text-gray-600">{s.items}</p>
                      </div>
                    ))}
                 </div>
              </section>
           )}
         </div>

         {(data.certifications.length > 0 || data.languages.length > 0) && (
           <section className="pt-4 border-t border-gray-100 mt-4 grid grid-cols-2 gap-10">
              {data.certifications.length > 0 && (
                <div>
                   <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Certifications</h2>
                   <ul className="text-sm text-gray-600 space-y-1">
                      {data.certifications.map(c => (
                        <li key={c.id}>{c.name} <span className="text-gray-400">({c.date})</span></li>
                      ))}
                   </ul>
                </div>
              )}
              {data.languages.length > 0 && (
                <div>
                   <h2 className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-3">Languages</h2>
                   <ul className="text-sm text-gray-600 space-y-1">
                      {data.languages.map(l => (
                        <li key={l.id}>{l.language} <span className="text-gray-400">- {l.proficiency}</span></li>
                      ))}
                   </ul>
                </div>
              )}
           </section>
         )}
      </div>
    );
  }
};

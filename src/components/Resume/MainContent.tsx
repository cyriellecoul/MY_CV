import { useState } from 'react'
import { useTranslation } from '@/lib/i18n'
import { resumeConfig } from '@/data/resume-config'
import { ExperienceItem } from './ExperienceItem'
import { ProjectItem } from './ProjectItem'
import { EducationItem } from './EducationItem'

export function MainContent() {
  const { resolve, resolveArray } = useTranslation()
  const { personal, experiences, projects, education, labels } = resumeConfig
  const [expandedExp, setExpandedExp] = useState<string | null>(() => {
    const detailsOpenExp = experiences.find((exp) => exp.detailsOpen)
    return detailsOpenExp ? detailsOpenExp.id : null
  })

  const toggleExp = (id: string) => {
    setExpandedExp(expandedExp === id ? null : id)
  }

  const experienceLabels = {
    mainTasks: resolve(labels.experience.mainTasks),
    mainFeatures: resolve(labels.experience.mainFeatures),
    moreTasks: resolve(labels.experience.moreTasks),
    training: labels.experience.training ? resolve(labels.experience.training) : undefined,
    techEnv: resolve(labels.experience.techEnv),
    technologies: resolve(labels.experience.technologies),
  }

  return (
    <div className="md:w-[70%] p-8">
      {/* Header */}
      <div className="mb-8 border-b border-resume-primary/10 pb-6 text-center">
        <h1 className="text-3xl md:text-4xl font-bold tracking-[0.15em] text-resume-text">
          {personal.name.toUpperCase()}
        </h1>
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <span aria-hidden="true" className="hidden h-px w-8 bg-resume-primary/40 sm:block" />
          <h2 className="text-sm font-semibold uppercase tracking-[0.16em] text-resume-primary sm:text-base">
            {resolve(personal.title)}
          </h2>
          <span aria-hidden="true" className="hidden h-px w-8 bg-resume-primary/40 sm:block" />
        </div>

        {personal.titleSpecialized && (
          <p className="mx-auto mt-5 max-w-3xl rounded-r-xl border-l-4 border-resume-primary/60 bg-resume-primary/5 px-5 py-4 text-left text-sm font-medium leading-relaxed text-resume-text sm:text-base">
            {resolve(personal.titleSpecialized)}
          </p>
        )}
      </div>

      {/* Experiences */}
      <div className="relative">
        <h2 className="text-sm font-bold tracking-widest text-resume-text mb-6 pb-2 border-b border-resume-primary/20">
          {resolve(labels.sections.experience)}
        </h2>
        <div className="space-y-2">
          {experiences.map((exp) => (
            <ExperienceItem
              key={exp.id}
              year={resolve(exp.period)}
              company={resolve(exp.company)}
              type={exp.type ? resolve(exp.type) : undefined}
              role={resolve(exp.role)}
              description={resolve(exp.description)}
              techs={exp.techs}
              expanded={expandedExp === exp.id}
              onToggle={() => toggleExp(exp.id)}
              logo={exp.logo}
              details={
                exp.details
                  ? {
                    context1: resolve(exp.details.context1),
                    context2: exp.details.context2 ? resolve(exp.details.context2) : '',
                    tasks: exp.details.tasks ? resolveArray(exp.details.tasks) : undefined,
                    features: exp.details.features ? resolveArray(exp.details.features) : undefined,
                    training: exp.details.training ? resolveArray(exp.details.training) : undefined,
                    env: resolve(exp.details.env),
                  }
                  : undefined
              }
              subItem={
                exp.subItem
                  ? {
                    title: resolve(exp.subItem.title),
                    description: resolve(exp.subItem.description),
                  }
                  : undefined
              }
              labels={experienceLabels}
              isHighlighted={exp.isHighlighted}
            />
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="mt-8">
        <h2 className="text-sm font-bold tracking-widest text-resume-text mb-4 pb-2 border-b border-resume-primary/20">
          {resolve(labels.sections.education)}
        </h2>
        <div className="space-y-4">
          {education.map((edu, i) => (
            <EducationItem
              key={`${resolve(edu.school)}-${resolve(edu.degree)}-${edu.period ?? i}`}
              school={resolve(edu.school)}
              degree={resolve(edu.degree)}
              city={edu.city ? resolve(edu.city) : undefined}
              period={edu.period}
              logo={edu.logo}
            />
          ))}
        </div>
      </div>

      {/* Projects */}
      {projects && projects.length > 0 && labels.sections.projects && (
        <div className="mt-8">
          <h2 className="text-sm font-bold tracking-widest text-resume-text mb-4 pb-2 border-b border-resume-primary/20">
            {resolve(labels.sections.projects)}
          </h2>
          <div className="space-y-1">
            {projects.map((project) => (
              <ProjectItem
                key={project.id}
                title={resolve(project.title)}
                description={resolve(project.description)}
                techs={project.techs}
                url={project.url}
                googlePlay={project.googlePlay}
                appleStore={project.appleStore}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

import { useTranslation } from '@/lib/i18n'
import { resumeConfig } from '@/data/resume-config'
import { SidebarSection } from './SidebarSection'
import { ContactItem } from './ContactItem'
import { SkillCategory } from './SkillCategory'
import { TechBadge } from './TechBadge'

function SidebarPhoto({ emoji }: { emoji?: string }) {
  return (
    <div className="flex justify-center mb-6">
      <div className="w-40 h-40 rounded-full bg-linear-to-br from-resume-primary to-resume-primary-light flex items-center justify-center border-2 border-resume-bg/30 shadow-lg">
        <span className="text-6xl">{emoji || '👨‍💻'}</span>
      </div>
    </div>
  )
}

export function Sidebar() {
  const { resolve } = useTranslation()
  const { personal, contact, skills, hobbies, labels } = resumeConfig

  return (
    <div className="md:w-[38%] bg-linear-to-b from-resume-sidebar-from to-resume-sidebar-to p-8">
      <SidebarPhoto emoji={personal.photoBackEmoji} />

      {/* Contact */}
      <SidebarSection title={resolve(labels.sections.contact)} className='mt-10'>
        <div className="space-y-4 mt-6">
          {contact.map((item) => (
            <ContactItem key={`${item.type}-${item.label}`} type={item.type} label={item.label} href={item.href} />
          ))}
        </div>
      </SidebarSection>

      {/* Skills */}
      <SidebarSection title={resolve(labels.sections.skills)} className='mt-12'>
        <div className="space-y-8">
          {skills.map((category, i) => (
            <SkillCategory key={`${resolve(category.title)}-${i}`} title={resolve(category.title)}>
              {category.type === 'badges' && (
                <div className="flex flex-wrap gap-3">
                  {category.items.map((item) => {
                    const techName = typeof item.name === 'string' ? item.name : Object.values(item.name)[0]
                    return <TechBadge key={techName} tech={techName} color={item.color} featured={item.featured} size="compact" />
                  })}
                </div>
              )}
              {category.type === 'text' && (
                <p className="text-sm text-resume-text-secondary">
                  {category.items
                    .map((item) => (typeof item.name === 'string' ? item.name : resolve(item.name)))
                    .join(', ')}
                </p>
              )}
              {category.type === 'languages' && (
                <div className="flex flex-wrap gap-2">
                  {category.items.map((item, j) => {
                    const name =
                      typeof item.name === 'string' ? item.name : resolve(item.name)

                    const level = item.level ? resolve(item.level) : null

                    return (
                      <div
                        key={`${name}-${j}`}
                        className="flex w-full items-center justify-between gap-3 rounded-lg border border-resume-primary/20 bg-resume-primary/5 px-3 py-2 text-sm text-resume-text"
                      >
                        <span className="font-semibold">{name}</span>

                        {level && (
                          <span className="rounded bg-resume-primary/15 px-2 py-0.5 text-xs font-medium text-resume-text">
                            {level}
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
              {category.type === 'bullets' && (
                <div className="space-y-1 text-sm text-resume-text-secondary">
                  {category.items.map((item, index) => (
                    <div key={index}>
                      • {typeof item.name === 'string' ? item.name : resolve(item.name)}
                    </div>
                  ))}
                </div>
              )}
            </SkillCategory>
          ))}
        </div>
      </SidebarSection>

      {/* Hobbies */}
      {hobbies && hobbies.length > 0 && labels.sections.hobbies && (
        <SidebarSection title={resolve(labels.sections.hobbies)} className='mt-12'>
          <div className="space-y-4 mt-6">
            {hobbies.map((hobby, i) => (
              <div key={`${resolve(hobby.title)}-${i}`}>
                <p className="font-medium text-ml text-resume-text">{resolve(hobby.title)}</p>
                {hobby.details?.map((detail, j) => (
                  <p key={j} className="text-ml text-resume-text-secondary">
                    {resolve(detail)}
                  </p>
                ))}
              </div>
            ))}
          </div>
        </SidebarSection>
      )}
    </div>
  )
}

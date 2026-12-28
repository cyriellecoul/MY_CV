import { useTranslation } from '@/lib/i18n'
import { resumeConfig } from '@/data/resume-config'
import { assetUrl } from '@/lib/utils'
import { detectedAssets } from 'virtual:detected-assets'
import { SidebarSection } from './SidebarSection'
import { ContactItem } from './ContactItem'
import { SkillCategory } from './SkillCategory'
import { TechBadge } from './TechBadge'

function SidebarPhoto({ photo, name, emoji }: { photo?: string; name: string; emoji?: string }) {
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
      {/* Photo / Profile image — priority: config > auto-detected > emoji fallback */}
      <SidebarPhoto
        photo={(personal.photo || detectedAssets.photo) ? assetUrl(personal.photo || detectedAssets.photo!) : undefined}
        name={personal.name}
        emoji={personal.photoBackEmoji}
      />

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
                    return <TechBadge key={techName} tech={techName} color={item.color} featured={item.featured} />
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
                        className="flex w-full items-center justify-between gap-3 rounded-lg border border-cyan-300/50 border-l-4 border-l-cyan-400 bg-cyan-50/80 px-3 py-2 text-sm text-resume-text dark:border-cyan-400/30 dark:bg-cyan-400/10"
                      >
                        <span className="font-semibold">{name}</span>

                        {level && (
                          <span className="rounded-md bg-cyan-200/60 px-2 py-1 text-xs font-bold text-cyan-800 dark:bg-cyan-400/15 dark:text-cyan-200">
                            {level}
                          </span>
                        )}
                      </div>
                    )
                  })}
                </div>
              )}
              {category.type === 'bullets' && (
                <div className="text-ml text-resume-text-secondary">
                  {category.items.map((item, index) => (
                    <span key={index}>
                      • {typeof item.name === 'string' ? item.name : resolve(item.name)}
                      <br />
                    </span>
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

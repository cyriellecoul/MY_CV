import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDownIcon } from '@/components/icons'
import { useBreakpoints } from '@/lib/hooks/useBreakpoints'
import { Modal } from '@/components/ui/Modal'
import { cn } from '@/lib/utils'
import { TechBadge } from './TechBadge'
import { ExperienceDetailsContent, renderBoldText } from './ExperienceDetails'

interface ExperienceItemProps {
  year: string
  company: string
  type?: string
  role: string
  description: string
  techs: string[]
  expanded: boolean
  onToggle: () => void
  logo?: string
  details?: {
    context1: string
    context2?: string
    tasks?: string[]
    features?: string[]
    training?: string[]
    env: string
  }
  subItem?: { title: string; description: string }
  labels: {
    mainTasks: string
    mainFeatures: string
    moreTasks: string
    training?: string
    techEnv: string
    technologies: string
  }
  isHighlighted?: boolean
}

export function ExperienceItem({
  year,
  company,
  type,
  role,
  description,
  techs,
  expanded,
  onToggle,
  logo,
  details,
  subItem,
  labels,
  isHighlighted = false,
}: ExperienceItemProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const { isDesktop } = useBreakpoints()
  const handleClick = () => {
    if (!details) return
    if (isDesktop) {
      onToggle()
    } else {
      setIsModalOpen(true)
    }
  }

  return (
    <motion.div
      className="relative"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={isHighlighted ? { scale: 1.02 } : {}}
      transition={{ duration: 0.2 }}
    >
      <button
        onClick={handleClick}
        aria-expanded={details ? expanded : undefined}
        className="w-full text-left group relative z-10 cursor-pointer"
      >
        <div
          className={cn(
            'py-3 rounded-lg px-3 -mx-3 transition-all duration-300',
            isHighlighted
              ? 'border-2 border-resume-primary/30 bg-resume-primary/5 hover:border-resume-primary/50 hover:shadow-md'
              : 'hover:bg-resume-primary/5'
          )}
        >
          <div className="flex items-start gap-4">
            <div className="w-24 shrink-0 flex flex-col items-center">
              <span className="text-xs font-bold text-resume-primary">{year}</span>
              {logo ? (
                <div className={cn(
                  'flex items-center justify-center h-full',
                  logo?.includes('chrono') ? 'py-5 mt-2' : 'py-10 mt-4'
                )}>
                  <div className={cn(
                    'rounded-lg flex items-center justify-center',
                    logo?.includes('chrono') ? 'bg-white w-16 h-16' : ''
                  )}>
                    <img src={logo} alt={company} className={cn(
                      'opacity-80 rounded-lg',
                      logo?.includes('chrono') ? 'h-12' : 'h-20'
                    )} />
                  </div>
                </div>
              ) : (
                <span className="text-xs font-bold text-resume-primary"></span>
              )}
            </div>

            <div className="flex-1 min-w-0 relative">
              {details && (
                <div className="absolute top-0 right-0 w-5 h-5 flex items-center justify-center">
                  {/* Animated spinning ring background */}
                  <motion.div
                    initial={false}
                    animate={expanded ? { rotate: 0, opacity: 0 } : { rotate: 360, opacity: 1 }}
                    transition={expanded ? { duration: 0.2 } : { duration: 2, repeat: Infinity, ease: 'linear' }}
                    className="absolute inset-0 rounded-full border-2 border-transparent border-t-resume-text-pink/40 border-r-resume-text-pink/40"
                  />
                  {/* Chevron icon */}
                  <motion.div
                    initial={false}
                    animate={{ rotate: expanded ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDownIcon className="w-4 h-4 text-resume-text-pink" />
                  </motion.div>
                </div>
              )}
              <div className="flex items-center gap-2 flex-wrap pr-6 md:pr-0">
                <h3 className="text-ml font-bold text-resume-text-secondary">{company}</h3>
                {type && (
                  <span className="text-xs px-2 py-0.5 bg-resume-primary/10 text-resume-primary rounded">
                    {type}
                  </span>
                )}
              </div>
              <p className="text-ms text-resume-text mt-0.5 font-extrabold">{role}</p>
              <p className="text-sm text-resume-text-secondary/80 mt-1 whitespace-pre-line line-clamp-8">{renderBoldText(description)}</p>

              {subItem && (
                <div className="mt-3 pl-3 border-l-2 border-resume-primary/20">
                  <p className="text-xs font-medium text-resume-text">{subItem.title}</p>
                  <p className="text-xs text-resume-text-secondary">{subItem.description}</p>
                </div>
              )}
            </div>
          </div>

          {techs.length > 0 && (
            <div className="mt-2 border-t border-resume-primary/10 pt-1">
              <div className="flex flex-wrap items-center gap-1.5">
                {techs.map((tech) => (
                  <TechBadge key={tech} tech={tech} size="compact" />
                ))}
              </div>
            </div>
          )}
        </div>
      </button>

      {
        isDesktop && details && (
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="-mx-3 overflow-hidden"
              >
                <div className="ml-0 mt-2 mb-4 p-4 bg-resume-bg rounded-lg border border-resume-primary/20">
                  <ExperienceDetailsContent
                    context1={details.context1}
                    context2={details.context2}
                    tasks={details.tasks}
                    features={details.features}
                    training={details.training}
                    env={details.env}
                    labels={labels}
                    variant="inline"
                  />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        )
      }

      {
        details && (
          <Modal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            header={
              <div>
                <h2 className="font-semibold text-lg text-resume-text">{company}</h2>
                <p className="text-sm text-resume-primary">{role}</p>
                <p className="text-xs text-resume-text-secondary mt-1">{year}</p>
              </div>
            }
          >
            <ExperienceDetailsContent
              context1={details.context1}
              context2={details.context2}
              tasks={details.tasks}
              training={details.training}
              env={details.env}
              techs={techs}
              description={description}
              labels={labels}
              variant="modal"
            />
            {subItem && (
              <div className="pt-3 mt-3 border-t border-resume-primary/20">
                <p className="text-sm font-medium text-resume-text mb-1">{subItem.title}</p>
                <p className="text-xl text-resume-text-secondary">{subItem.description}</p>
              </div>
            )}
          </Modal>
        )
      }
    </motion.div >
  )
}

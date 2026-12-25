import { lazy, Suspense, useEffect, useRef } from 'react'
import {
  Box,
  Button,
  Container,
  Flex,
  Heading,
  IconButton,
  Input,
  InputGroup,
  InputLeftElement,
  InputRightElement,
  FormControl,
  SimpleGrid,
  Stack,
  Text,
  Wrap,
  WrapItem,
} from '@chakra-ui/react'
import { FiArrowUpRight, FiSearch, FiX } from 'react-icons/fi'
import { useTranslation } from 'react-i18next'
import { projects } from '../../data/projectsData'
import { skills } from '../../data/skillsData'
import useProjectFilters, { projectCategories } from '../../hooks/useProjectFilters'
import { matchesProject } from '../../utils/projectSearch'
import ProjectDetailsBoundary from '../projects/ProjectDetailsBoundary'
import { asArray } from '../../utils/content'
import useProjectDetails, { projectLink } from '../../hooks/useProjectDetails'
import HtmlBlock from '../ui/HtmlBlock'
import ProjectImage from '../projects/ProjectImage'
import SectionHeading from '../ui/SectionHeading'
import Tag from '../ui/Tag'

const ProjectDialog = lazy(() => import('../projects/ProjectDialog'))

export default function ProjectsSection() {
  const { t } = useTranslation()
  const filters = useProjectFilters()
  const { category, query, skill, updateFilters } = filters
  const searchRef = useRef(null)
  const activeSkill = skills.find((item) => item.id === skill)
  const { project: selectedProject, isOpen, openProject, closeProject } = useProjectDetails()
  const returnFocus = useRef(null)
  const sectionRef = useRef(null)
  useEffect(() => {
    returnFocus.current ??= sectionRef.current
  }, [])
  const visibleProjects = projects.filter((project) => matchesProject(project, filters, t))
  const visibleCount = visibleProjects.length
  const resetFilters = () => {
    updateFilters({ category: 'all', query: '', skill: '' })
    searchRef.current?.focus({ preventScroll: true })
  }

  return (
    <Box
      as="section"
      ref={sectionRef}
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-title"
      className="content-band"
    >
      <Container maxW="1200px">
        <div className="projects-head">
          <SectionHeading id="projects-title" title={t('projectSection.title')} />
          <FormControl className="project-search">
            <InputGroup>
              <InputLeftElement pointerEvents="none" height="48px">
                <FiSearch aria-hidden="true" />
              </InputLeftElement>
              <Input
                id="project-search"
                ref={searchRef}
                type="search"
                aria-label={t('projectSection.searchLabel')}
                value={query}
                maxLength={120}
                placeholder={t('projectSection.searchPlaceholder')}
                aria-controls="project-results"
                onChange={(event) => updateFilters({ query: event.target.value })}
                className="portfolio-input"
                paddingRight="48px"
              />
              {query && (
                <InputRightElement height="48px" width="48px">
                  <IconButton
                    aria-label={t('projectSection.clearSearch')}
                    icon={<FiX />}
                    variant="ghost"
                    onClick={() => {
                      updateFilters({ query: '' })
                      searchRef.current?.focus()
                    }}
                  />
                </InputRightElement>
              )}
            </InputGroup>
          </FormControl>
          <Flex className="project-toolbar">
            <Flex
              role="group"
              aria-label={t('projectSection.filterLabel')}
              className="project-filters"
            >
              {projectCategories.map((item) => (
                <Button
                  key={item}
                  className={`filter-button${category === item ? ' filter-active' : ''}`}
                  aria-pressed={category === item}
                  aria-controls="project-results"
                  onClick={() => updateFilters({ category: item })}
                >
                  {t(`projectSection.filters.${item}`)}
                </Button>
              ))}
            </Flex>
            <Text className="project-count" role="status" aria-live="polite" aria-atomic="true">
              {t('projectSection.count', { count: visibleCount })}
            </Text>
          </Flex>
        </div>
        {activeSkill && (
          <Flex className="active-skill-filter">
            <Text>{t('projectSection.skillFilter', { skill: t(activeSkill.titleKey) })}</Text>
            <Button
              className="text-action"
              onClick={() => {
                updateFilters({ skill: '' })
                searchRef.current?.focus({ preventScroll: true })
              }}
              rightIcon={<FiX />}
            >
              {t('projectSection.removeSkill')}
            </Button>
          </Flex>
        )}
        {visibleCount === 0 && (
          <Box className="project-empty">
            <Heading as="h3" size="sm">
              {t('projectSection.noResultsTitle')}
            </Heading>
            <Text>{t('projectSection.noResultsBody')}</Text>
            <Button className="secondary-action" onClick={resetFilters}>
              {t('projectSection.resetFilters')}
            </Button>
          </Box>
        )}
        <SimpleGrid
          id="project-results"
          data-count={visibleCount}
          columns={{ base: 1, md: 2 }}
          spacing={6}
        >
          {projects.map((project) => {
            const chips = asArray(t(`projects.items.${project.key}.chips`, { returnObjects: true }))
            const title = t(project.titleKey)
            return (
              <Box
                as="article"
                className="project-card"
                key={project.id}
                hidden={!visibleProjects.includes(project)}
              >
                <ProjectImage project={project} />
                <Stack spacing={3} className="project-body">
                  <Flex className="project-heading">
                    <Heading as="h3">{title}</Heading>
                    <time>{project.year}</time>
                  </Flex>
                  <HtmlBlock html={t(project.shortHtmlKey)} />
                  <Wrap spacing={2}>
                    {chips.map((chip) => (
                      <WrapItem key={chip}>
                        <Tag>{chip}</Tag>
                      </WrapItem>
                    ))}
                  </Wrap>
                  <Button
                    as="a"
                    href={projectLink(project)}
                    className="text-action project-link"
                    aria-label={`${t('actions.readCaseStudy')}: ${title}`}
                    aria-haspopup="dialog"
                    onClick={(event) => {
                      returnFocus.current = event.currentTarget
                      openProject(event, project)
                    }}
                    rightIcon={<FiArrowUpRight />}
                  >
                    {t('actions.readCaseStudy')}
                  </Button>
                </Stack>
              </Box>
            )
          })}
        </SimpleGrid>
        <ProjectDetailsBoundary
          project={selectedProject}
          isOpen={isOpen}
          onClose={closeProject}
          finalFocusRef={returnFocus}
          t={t}
        >
          <Suspense fallback={<Text role="status">{t('projectSection.loading')}</Text>}>
            {selectedProject && (
              <ProjectDialog
                project={selectedProject}
                isOpen={isOpen}
                onClose={closeProject}
                finalFocusRef={returnFocus}
              />
            )}
          </Suspense>
        </ProjectDetailsBoundary>
      </Container>
    </Box>
  )
}

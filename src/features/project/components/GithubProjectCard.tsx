import { Badge, Box, Flex, HStack, Link, Text, VStack } from '@chakra-ui/react'
import { Card } from '@/shared/components/Card'
import type { GithubProject } from '../data/githubProjects'

type GithubProjectCardProps = {
  project: GithubProject
}

type CaseStudySectionProps = {
  label: string
  content: string
}

function CaseStudySection({ label, content }: CaseStudySectionProps) {
  return (
    <Box textAlign="left">
      <Text
        color="cyan.300"
        fontSize="2xs"
        fontWeight="700"
        letterSpacing="0.06em"
        textTransform="uppercase"
        mb="1"
      >
        {label}
      </Text>
      <Text color="gray.200" fontSize="xs" lineHeight="1.65">
        {content}
      </Text>
    </Box>
  )
}

export function GithubProjectCard({ project }: GithubProjectCardProps) {
  return (
    <Card
      as="article"
      display="flex"
      flexDirection="column"
      h="100%"
      heading={project.name}
    >
      <VStack align="flex-start" gap="4" h="100%">
        <Flex wrap="wrap" gap="2">
          <Badge
            colorPalette="cyan"
            variant="solid"
            fontSize="2xs"
            letterSpacing="0"
          >
            {project.language}
          </Badge>
          {project.stack.map((tech) => (
            <Badge
              key={tech}
              colorPalette="cyan"
              variant="subtle"
              fontSize="2xs"
              letterSpacing="0"
            >
              {tech}
            </Badge>
          ))}
        </Flex>

        <Text color="white" fontSize="sm" fontWeight="600" lineHeight="1.6" textAlign="left">
          {project.tagline}
        </Text>

        <VStack align="flex-start" gap="3" w="100%">
          <CaseStudySection label="Contexto & Problema" content={project.context} />
          <CaseStudySection label="Decisões Técnicas" content={project.decisions} />
          <CaseStudySection label="Desafios" content={project.challenges} />
          <CaseStudySection label="Resultados" content={project.results} />
        </VStack>

        <HStack gap="5" mt="auto" pt="2">
          {project.href && (
            <Link
              href={project.href}
              target="_blank"
              rel="noreferrer"
              color="cyan.300"
              fontSize="sm"
              fontWeight="700"
              textDecoration="none"
              _hover={{ color: 'cyan.200', textDecoration: 'underline' }}
            >
              Ver código no GitHub →
            </Link>
          )}

          {project.demoHref && (
            <Link
              href={project.demoHref}
              target="_blank"
              rel="noreferrer"
              color={project.href ? 'gray.200' : 'cyan.300'}
              fontSize="sm"
              fontWeight={project.href ? '600' : '700'}
              textDecoration="none"
              _hover={{ color: 'cyan.200', textDecoration: 'underline' }}
            >
              Acessar demo ↗
            </Link>
          )}
        </HStack>
      </VStack>
    </Card>
  )
}

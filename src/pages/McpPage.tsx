import { Box, Typography } from '@mui/material';
import { Trans, useTranslation } from 'react-i18next';
import { Link as RouterLink } from 'react-router-dom';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import TerminalOutlinedIcon from '@mui/icons-material/TerminalOutlined';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import SmartToyOutlinedIcon from '@mui/icons-material/SmartToyOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import TaskAltOutlinedIcon from '@mui/icons-material/TaskAltOutlined';
import { Header } from '../components/Header/Header';
import { Footer } from '../components/Footer/Footer';
import { Section } from '../components/primitives/Section';
import { SectionHeader } from '../components/primitives/SectionHeader';
import { NeuPanel } from '../components/primitives/NeuPanel';
import { NeuButton } from '../components/primitives/NeuButton';
import { CtaButton } from '../components/primitives/CtaButton';
import { IconWell } from '../components/primitives/IconWell';
import { BlockHeading } from '../components/primitives/BlockHeading';
import { AnimateOnScroll } from '../components/common/AnimateOnScroll';
import { CodeBlock } from '../docs/components/CodeBlock';
import { inlineCode } from '../docs/components/inlineCode';
import { quietLinkSx } from '../theme/neu';
import { soft } from '../theme/tokens';
import { Seo } from '../seo/Seo';

/** The full setup guide and tool reference under /docs (content/docs/ai/connect-your-agent.md). */
const SETUP_GUIDE = '/docs/connect-your-agent';

const MCP_URL = 'https://mcp.fintela.io/mcp';
/** Split with shell line continuations so it fits a half-width card and still pastes as one command. */
const CLAUDE_CODE_COMMAND = `claude mcp add --transport http \\
  --client-id fintela-mcp-code \\
  fintela ${MCP_URL}`;

/**
 * Quick setup, one card per client. Each step is an i18n string that may hold
 * <code> and <b> tags; a step with `code` shows a copyable block under it.
 */
const SETUP_CLIENTS = [
  {
    key: 'claudeCode',
    icon: <TerminalOutlinedIcon />,
    steps: [
      { key: 'add', code: { language: 'bash', label: 'terminal', text: CLAUDE_CODE_COMMAND } },
      { key: 'auth' },
      { key: 'signIn' },
    ],
  },
  {
    key: 'claudeAi',
    icon: <LanguageOutlinedIcon />,
    steps: [
      { key: 'open' },
      { key: 'url', code: { language: 'http', label: 'server URL', text: MCP_URL } },
      { key: 'client' },
      { key: 'connect' },
    ],
  },
] as const;

/** How it works: the three steps, the last one always a person's. */
const STEP_ITEMS = [
  { key: 'propose', icon: <SmartToyOutlinedIcon /> },
  { key: 'validate', icon: <FactCheckOutlinedIcon /> },
  { key: 'confirm', icon: <TaskAltOutlinedIcon /> },
] as const;

const SetupCard = ({ client }: { client: (typeof SETUP_CLIENTS)[number] }) => {
  const { t } = useTranslation('pages');
  const base = `mcp.setup.${client.key}`;
  return (
    <NeuPanel variant="tile" sx={{ height: '100%', p: { xs: 2.5, md: 3 } }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5, mb: 2 }}>
        <IconWell size={40}>{client.icon}</IconWell>
        <Typography component="h3" sx={{ fontWeight: 700, color: soft.text, fontSize: '1.1rem' }}>
          {t(`${base}.title`)}
        </Typography>
      </Box>
      <Box
        component="ol"
        sx={{
          m: 0,
          pl: 2.5,
          color: soft.textSecondary,
          fontSize: '0.92rem',
          lineHeight: 1.65,
          '& > li': { my: 1.25, pl: 0.5 },
          '& > li::marker': { color: soft.linkAccent, fontWeight: 700 },
          '& code': inlineCode,
          '& strong': { color: soft.text, fontWeight: 600 },
          // CodeBlock carries a page-level margin; inside a step it sits tight.
          '& li > div': { my: 1.25 },
        }}
      >
        {client.steps.map((step) => (
          <li key={step.key}>
            <Trans t={t} i18nKey={`${base}.steps.${step.key}`} components={{ code: <code />, b: <strong /> }} />
            {'code' in step && <CodeBlock language={step.code.language} filename={step.code.label} code={step.code.text} />}
          </li>
        ))}
      </Box>
    </NeuPanel>
  );
};

const StepTile = ({ index, itemKey, icon }: { index: number; itemKey: string; icon: React.ReactNode }) => {
  const { t } = useTranslation('pages');
  return (
    <NeuPanel variant="tile" sx={{ height: '100%', p: { xs: 2.5, md: 3 }, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
        <IconWell size={40}>{icon}</IconWell>
        <Typography sx={{ fontSize: '0.78rem', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: soft.linkAccent }}>
          {String(index + 1).padStart(2, '0')}
        </Typography>
      </Box>
      <Typography sx={{ fontWeight: 700, color: soft.text, fontSize: '1.05rem' }}>
        {t(`mcp.steps.items.${itemKey}.title`)}
      </Typography>
      <Typography sx={{ color: soft.textSecondary, fontSize: '0.88rem', lineHeight: 1.6 }}>
        {t(`mcp.steps.items.${itemKey}.desc`)}
      </Typography>
    </NeuPanel>
  );
};

/**
 * Product menu's "Fintela MCP" item: connect a fund's own AI agent (Claude
 * Code, claude.ai) to Fintela. The page leads with the copy-paste setup for
 * each client, then the three-step loop (agent proposes, Fintela validates,
 * a person confirms). Everything else lives in the setup guide under /docs.
 */
export const McpPage = () => {
  const { t } = useTranslation('pages');

  return (
    <Box sx={{ minHeight: '100vh' }}>
      <Seo title={t('mcp.seo.title')} description={t('mcp.seo.description')} />
      <Header />

      <Box component="main" id="content">
        <Section size="lg">
          <SectionHeader
            level="h1"
            eyebrow={t('mcp.eyebrow')}
            title={
              <>
                {t('mcp.title')}
                <br />
              </>
            }
            titleAccent={t('mcp.titleAccent')}
            description={t('mcp.description')}
          />

          <Box sx={{ mt: { xs: 3, md: 4 }, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', gap: 2 }}>
            <CtaButton kind="trial" placement="mcp_hero" endIcon={<ArrowForwardIcon />} />
            <NeuButton tone="raised" to={SETUP_GUIDE}>
              {t('mcp.ctaSecondary')}
            </NeuButton>
          </Box>

          {/* Quick setup */}
          <Box id="setup" sx={{ mt: { xs: 7, md: 9 }, scrollMarginTop: 96 }}>
            <BlockHeading eyebrow={t('mcp.setup.eyebrow')} title={t('mcp.setup.title')} />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'repeat(2, minmax(0, 1fr))' }, gap: { xs: 2, md: 2.5 } }}>
              {SETUP_CLIENTS.map((c, idx) => (
                <AnimateOnScroll key={c.key} delay={idx * 80} stretch>
                  <SetupCard client={c} />
                </AnimateOnScroll>
              ))}
            </Box>
            <Typography sx={{ mt: 2.5, fontSize: '0.92rem', color: soft.textSecondary }}>
              {t('mcp.setup.tryIt')}
            </Typography>
          </Box>

          {/* How it works */}
          <Box sx={{ mt: { xs: 7, md: 9 } }}>
            <BlockHeading eyebrow={t('mcp.steps.eyebrow')} title={t('mcp.steps.title')} />
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' }, gap: { xs: 2, md: 2.5 } }}>
              {STEP_ITEMS.map((s, idx) => (
                <AnimateOnScroll key={s.key} delay={idx * 80} stretch>
                  <StepTile index={idx} itemKey={s.key} icon={s.icon} />
                </AnimateOnScroll>
              ))}
            </Box>
            <Typography sx={{ mt: 2.5, fontSize: '0.92rem', color: soft.textSecondary, maxWidth: 760 }}>
              {t('mcp.steps.note')}
            </Typography>
          </Box>

          <Box sx={{ mt: { xs: 5, md: 6 } }}>
            <Box
              component={RouterLink}
              to={SETUP_GUIDE}
              sx={[quietLinkSx, { display: 'inline-flex', alignItems: 'center', gap: 0.75, fontSize: '0.92rem', fontWeight: 600, color: soft.linkAccent }]}
            >
              {t('mcp.guideLink')}
              <ArrowForwardIcon sx={{ fontSize: 16 }} />
            </Box>
          </Box>
        </Section>
      </Box>

      <Footer />
    </Box>
  );
};

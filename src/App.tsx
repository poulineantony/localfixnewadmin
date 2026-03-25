import { useMemo, useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  CssBaseline,
  Stack,
  Switch,
  TextField,
  ThemeProvider,
  Typography,
  createTheme,
} from '@mui/material';
import SaveRoundedIcon from '@mui/icons-material/SaveRounded';
import StorageRoundedIcon from '@mui/icons-material/StorageRounded';
import TranslateRoundedIcon from '@mui/icons-material/TranslateRounded';
import HubRoundedIcon from '@mui/icons-material/HubRounded';
import { moduleCatalog } from './modules/dashboard/moduleCatalog';
import { loadCustomerExperience, saveCustomerExperience } from './services/appConfigService';
import { backendBlueprint, supportedLanguages } from './types/platform';

const prettyJson = (value: unknown) => JSON.stringify(value, null, 2);

const muiTheme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#FC8019',
    },
    background: {
      default: '#FFF7F0',
      paper: '#FFFFFF',
    },
  },
  shape: {
    borderRadius: 18,
  },
  typography: {
    fontFamily: 'Inter, system-ui, sans-serif',
  },
});

export default function App() {
  const [config, setConfig] = useState(() => loadCustomerExperience());
  const [status, setStatus] = useState('Draft loaded from local storage.');
  const [jsonDrafts, setJsonDrafts] = useState<Record<string, string>>(() =>
    Object.fromEntries(config.sections.map((section) => [section.id, prettyJson(section.content || {})]))
  );

  const orderedSections = useMemo(
    () => [...config.sections].sort((left, right) => left.displayOrder - right.displayOrder),
    [config.sections]
  );

  const updateSection = (
    id: string,
    updater: (section: (typeof config.sections)[number]) => Partial<(typeof config.sections)[number]>
  ) => {
    setConfig((current) => ({
      ...current,
      sections: current.sections.map((section) =>
        section.id === id ? { ...section, ...updater(section) } : section
      ),
    }));
  };

  const handleSave = async () => {
    const nextConfig = await saveCustomerExperience(config);
    setConfig(nextConfig);
    setStatus(`Draft saved at ${new Date(nextConfig.updatedAt).toLocaleTimeString()}.`);
  };

  const handleJsonChange = (sectionId: string, rawValue: string, fallbackContent: unknown) => {
    setJsonDrafts((current) => ({
      ...current,
      [sectionId]: rawValue,
    }));

    try {
      const parsed = JSON.parse(rawValue) as Record<string, unknown>;
      updateSection(sectionId, () => ({ content: parsed }));
      setStatus(`Parsed JSON for ${sectionId}.`);
    } catch (error) {
      setStatus(`Editing ${sectionId}: JSON is not valid yet.`);
      updateSection(sectionId, () => ({ content: fallbackContent as Record<string, unknown> }));
    }
  };

  return (
    <ThemeProvider theme={muiTheme}>
      <CssBaseline />
      <Box sx={{ minHeight: '100vh', background: 'linear-gradient(180deg, #FFF7F0 0%, #FFF1E0 100%)' }}>
        <Box sx={{ maxWidth: 1480, mx: 'auto', px: { xs: 2, md: 3 }, py: 4 }}>
          <Card
            sx={{
              mb: 2.5,
              color: '#fff',
              background: 'linear-gradient(135deg, #FC8019 0%, #FF9F45 100%)',
              boxShadow: '0 24px 48px rgba(252,128,25,0.18)',
            }}
          >
            <CardContent sx={{ p: 4 }}>
              <Stack direction={{ xs: 'column', md: 'row' }} justifyContent="space-between" gap={3}>
                <Box>
                  <Typography variant="overline" sx={{ opacity: 0.8, letterSpacing: '0.18em', fontWeight: 800 }}>
                    localfixnewadmin
                  </Typography>
                  <Typography variant="h3" sx={{ fontWeight: 900, mb: 1 }}>
                    Agensis backoffice for localfixnew
                  </Typography>
                  <Typography sx={{ maxWidth: 900, opacity: 0.92, lineHeight: 1.6 }}>
                    React + Vite + MUI admin for a separate backend powered by NestJS + Prisma + PostgreSQL, with Redis + BullMQ workflows and DB-managed translations.
                  </Typography>
                </Box>
                <Button
                  variant="contained"
                  startIcon={<SaveRoundedIcon />}
                  onClick={handleSave}
                  sx={{
                    alignSelf: { xs: 'flex-start', md: 'center' },
                    bgcolor: '#fff',
                    color: 'primary.main',
                    fontWeight: 800,
                    '&:hover': { bgcolor: '#FFF7F0' },
                  }}
                >
                  Save draft
                </Button>
              </Stack>
            </CardContent>
          </Card>

          <Alert severity="info" sx={{ mb: 2.5 }}>
            {status}
          </Alert>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', md: 'repeat(4, minmax(0, 1fr))' },
              gap: 2,
              mb: 2.5,
            }}
          >
            <Card>
              <CardContent>
                <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                  <StorageRoundedIcon color="primary" />
                  <Typography variant="overline" sx={{ fontWeight: 800 }}>
                    Database
                  </Typography>
                </Stack>
                <Typography variant="h6" sx={{ fontWeight: 900 }}>
                  {backendBlueprint.databaseName}
                </Typography>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                  <HubRoundedIcon color="primary" />
                  <Typography variant="overline" sx={{ fontWeight: 800 }}>
                    Route Prefix
                  </Typography>
                </Stack>
                <Typography variant="h6" sx={{ fontWeight: 900 }}>
                  {backendBlueprint.controllerPrefix}
                </Typography>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                  <TranslateRoundedIcon color="primary" />
                  <Typography variant="overline" sx={{ fontWeight: 800 }}>
                    Languages
                  </Typography>
                </Stack>
                <Stack direction="row" spacing={1} useFlexGap flexWrap="wrap">
                  {supportedLanguages.map((language) => (
                    <Chip key={language} label={language.toUpperCase()} color="primary" variant="outlined" />
                  ))}
                </Stack>
              </CardContent>
            </Card>
            <Card>
              <CardContent>
                <Typography variant="overline" sx={{ fontWeight: 800 }}>
                  Fallback Rule
                </Typography>
                <Typography variant="h6" sx={{ fontWeight: 900, mt: 1 }}>
                  English only
                </Typography>
                <Typography color="text.secondary" sx={{ mt: 1 }}>
                  English must remain enabled and seeded in the database.
                </Typography>
              </CardContent>
            </Card>
          </Box>

          <Card sx={{ mb: 2.5 }}>
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="h5" sx={{ fontWeight: 900 }}>
                  Backoffice module map
                </Typography>
                <Chip label={`${moduleCatalog.length} modules`} color="primary" />
              </Stack>
              <Box
                sx={{
                  display: 'grid',
                  gridTemplateColumns: { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' },
                  gap: 2,
                }}
              >
                {moduleCatalog.map((module) => (
                  <Card key={module.key} variant="outlined" sx={{ bgcolor: '#FFFaf6' }}>
                    <CardContent>
                      <Typography variant="h6" sx={{ fontWeight: 800, mb: 1 }}>
                        {module.title}
                      </Typography>
                      <Typography color="text.secondary">{module.summary}</Typography>
                    </CardContent>
                  </Card>
                ))}
              </Box>
            </CardContent>
          </Card>

          <Box
            sx={{
              display: 'grid',
              gridTemplateColumns: { xs: '1fr', lg: '1.1fr 0.9fr' },
              gap: 2.5,
            }}
          >
            <Card>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h5" sx={{ fontWeight: 900 }}>
                    Dynamic home config
                  </Typography>
                  <Chip label={`${config.sections.length} sections`} color="primary" />
                </Stack>

                <Stack spacing={2}>
                  {orderedSections.map((section) => (
                    <Card key={section.id} variant="outlined" sx={{ bgcolor: '#FFFaf6' }}>
                      <CardContent>
                        <Stack
                          direction={{ xs: 'column', md: 'row' }}
                          justifyContent="space-between"
                          alignItems={{ xs: 'flex-start', md: 'center' }}
                          spacing={2}
                          mb={2}
                        >
                          <Box>
                            <Typography variant="h6" sx={{ fontWeight: 800 }}>
                              {section.id}
                            </Typography>
                            <Typography color="text.secondary">Type: {section.type}</Typography>
                          </Box>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <Typography variant="body2">{section.enabled ? 'Enabled' : 'Hidden'}</Typography>
                            <Switch
                              checked={section.enabled}
                              onChange={(event) =>
                                updateSection(section.id, () => ({ enabled: event.target.checked }))
                              }
                            />
                          </Stack>
                        </Stack>

                        <Stack spacing={2}>
                          <TextField
                            type="number"
                            label="Display order"
                            value={section.displayOrder}
                            onChange={(event) =>
                              updateSection(section.id, () => ({
                                displayOrder: Number(event.target.value || 0),
                              }))
                            }
                          />
                          <TextField
                            multiline
                            minRows={10}
                            label="Content JSON"
                            value={jsonDrafts[section.id] ?? prettyJson(section.content || {})}
                            onChange={(event) =>
                              handleJsonChange(section.id, event.target.value, section.content)
                            }
                          />
                        </Stack>
                      </CardContent>
                    </Card>
                  ))}
                </Stack>
              </CardContent>
            </Card>

            <Card>
              <CardContent>
                <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                  <Typography variant="h5" sx={{ fontWeight: 900 }}>
                    Payload preview
                  </Typography>
                  <Chip label={config.themeVariant} color="primary" variant="outlined" />
                </Stack>
                <Box
                  component="pre"
                  sx={{
                    m: 0,
                    p: 2,
                    borderRadius: 3,
                    bgcolor: '#1A1A1A',
                    color: '#FFF7F0',
                    overflow: 'auto',
                    minHeight: 700,
                    fontSize: 13,
                    lineHeight: 1.6,
                    whiteSpace: 'pre-wrap',
                    wordBreak: 'break-word',
                  }}
                >
                  {prettyJson(config)}
                </Box>
              </CardContent>
            </Card>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}

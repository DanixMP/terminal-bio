// Terminal.bio — Config loader and validator

export async function loadConfig() {
  try {
    const response = await fetch('/bio.config.json');
    
    if (!response.ok) {
      throw new Error(`Failed to fetch config: ${response.status}`);
    }

    const config = await response.json();
    validateConfig(config);
    
    return config;
  } catch (error) {
    console.error('Config loading error:', error);
    throw error;
  }
}

function validateConfig(config) {
  // Required fields
  const required = [
    'identity.name',
    'identity.github',
    'identity.email'
  ];

  for (const path of required) {
    const value = getNestedValue(config, path);
    if (!value || typeof value !== 'string') {
      throw new Error(`Required field missing or invalid: ${path}`);
    }
  }

  // Validate projects
  if (config.projects) {
    const slugs = new Set();
    
    config.projects.forEach((project, i) => {
      if (!project.slug) {
        throw new Error(`Project at index ${i} missing slug`);
      }
      
      if (!/^[a-z0-9-]+$/.test(project.slug)) {
        throw new Error(`Project slug "${project.slug}" must be lowercase, hyphenated`);
      }
      
      if (slugs.has(project.slug)) {
        throw new Error(`Duplicate project slug: ${project.slug}`);
      }
      
      slugs.add(project.slug);
      
      if (project.status && !['active', 'wip', 'archived'].includes(project.status)) {
        console.warn(`Project "${project.slug}" has invalid status: ${project.status}`);
      }
    });
  }

  // Warn about optional fields
  const optional = [
    'identity.title',
    'identity.location',
    'identity.bio',
    'links.github',
    'links.linkedin',
    'links.resume'
  ];

  for (const path of optional) {
    const value = getNestedValue(config, path);
    if (!value) {
      console.warn(`Optional field missing: ${path}`);
    }
  }

  console.log('✓ Config loaded and validated');
}

function getNestedValue(obj, path) {
  return path.split('.').reduce((current, key) => current?.[key], obj);
}

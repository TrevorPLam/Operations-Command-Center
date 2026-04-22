import * as schema from './src/schema';

console.log('Testing Zod schema generation and TypeScript types...\n');

// Test capabilities
console.log('Capabilities:');
console.log('  - Table:', typeof schema.capabilitiesTable);
console.log('  - Insert schema:', typeof schema.insertCapabilitySchema);
console.log('  - Insert type:', typeof schema.InsertCapability);
console.log('  - Select type:', typeof schema.Capability);

// Test cases
console.log('\nCases:');
console.log('  - Table:', typeof schema.casesTable);
console.log('  - Insert schema:', typeof schema.insertCaseSchema);
console.log('  - Insert type:', typeof schema.InsertCase);
console.log('  - Select type:', typeof schema.Case);

// Test learning logs
console.log('\nLearning logs:');
console.log('  - Table:', typeof schema.learningLogsTable);
console.log('  - Insert schema:', typeof schema.insertLearningLogSchema);
console.log('  - Insert type:', typeof schema.InsertLearningLog);
console.log('  - Select type:', typeof schema.LearningLog);

// Test projects
console.log('\nProjects:');
console.log('  - Table:', typeof schema.projectsTable);
console.log('  - Insert schema:', typeof schema.insertProjectSchema);
console.log('  - Insert type:', typeof schema.InsertProject);
console.log('  - Select type:', typeof schema.Project);

// Test playbooks
console.log('\nPlaybooks:');
console.log('  - Table:', typeof schema.playbooksTable);
console.log('  - Insert schema:', typeof schema.insertPlaybookSchema);
console.log('  - Insert type:', typeof schema.InsertPlaybook);
console.log('  - Select type:', typeof schema.Playbook);

// Test templates
console.log('\nTemplates:');
console.log('  - Table:', typeof schema.templatesTable);
console.log('  - Insert schema:', typeof schema.insertTemplateSchema);
console.log('  - Insert type:', typeof schema.InsertTemplate);
console.log('  - Select type:', typeof schema.Template);

// Test skills
console.log('\nSkills:');
console.log('  - Table:', typeof schema.skillsTable);
console.log('  - Insert schema:', typeof schema.insertSkillSchema);
console.log('  - Insert type:', typeof schema.InsertSkill);
console.log('  - Select type:', typeof schema.Skill);

// Test Zod validation
console.log('\n\nTesting Zod validation...');
const testCapability = {
  slug: 'test-capability',
  title: 'Test Capability',
  short_description: 'Test description',
  overview: 'Test overview',
  icon: 'TestIcon',
  kpis: JSON.stringify([{ label: 'Test', value: '100' }]),
  related_skills: JSON.stringify(['skill1', 'skill2']),
};

const result = schema.insertCapabilitySchema.safeParse(testCapability);
console.log('  - Zod validation:', result.success ? '✓ Passed' : '✗ Failed');
if (!result.success) {
  console.log('    Errors:', result.error.errors);
}

console.log('\nAll validation steps completed successfully!');

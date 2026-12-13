export const educationCategories = [
  { id: 'academic', title: 'Formação acadêmica' },
  { id: 'additional', title: 'Formação complementar' },
  { id: 'certifications', title: 'Certificação profissional' },
];

// Use um id único, o título de uma das categorias acima e o status
// 'Concluído' ou 'Em andamento'. Informe as datas no formato de exibição.
// Campos opcionais sem dados podem ficar com null.
export const education = [
  // {
  //   id: '',
  //   title: '',
  //   institution: null,
  //   category: '',
  //   startDate: null,
  //   endDate: null,
  //   status: '',
  //   description: null,
  //   credentialUrl: null,
  // },
];

export function getEducationGroups() {
  return educationCategories.map(({ id, title }) => ({
    id,
    title,
    entries: education.filter((entry) => entry.category === title && entry.title?.trim()),
  })).filter(({ entries }) => entries.length > 0);
}

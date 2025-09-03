import type { Sources } from '@gbu/rapid-extensibility';

export const listViewSources: Sources = {
  listView: {
    allowedFields: ['GbuListView'],
    /**
     * Example integration with the list view.
     *
     * @param root0 -
     * @param root0.locale - translation locale to be requested
     */
    callback: async ({ locale }) => {
      switch (locale) {
        case 'en-US':
          return [
            { id: '1', name: 'Chris Black', title: 'Oracle Cloud Infrastructure GTM Channel Director EMEA', initials: 'CB' },
            { id: '2', name: 'Christine Cooper', title: 'Senior Principal Escalation Manager', initials: 'CC' },
            { id: '3', name: 'Chris Benalamore', title: 'Area Business Operations Director EMEA & JAPAC', initials: 'CB' },
            { id: '4', name: 'Christopher Johnson', title: 'Vice-President HCM Application Development', initials: 'CJ' },
          ];
          break;
        case 'de-DE':
          return [
            { id: '1', name: 'Chris Black', title: 'Oracle Cloud Infrastruktur GTM Channel Director EMEA', initials: 'CB' },
            { id: '2', name: 'Christine Cooper', title: 'Senior Leiter Eskalation Manager', initials: 'CC' },
            { id: '3', name: 'Chris Benalamore', title: 'Bereich Geschäftsbetrieb Director EMEA & JAPAC', initials: 'CB' },
            { id: '4', name: 'Christopher Johnson', title: 'Vice-President HCM Anwendungsentwicklung', initials: 'CJ' },
          ];
          break;
        case 'es-MX':
          return [
            { id: '1', name: 'Chris Black ', title: 'Director de canal de Oracle Cloud Infrastructure GTM EMEA', initials: 'CB' },
            { id: '2', name: 'Christine Cooper', title: 'Gerente senior de escalamiento principal', initials: 'CC' },
            { id: '3', name: 'Chris Benalamore', title: 'Director de Operaciones Comerciales del Área EMEA & JAPAC', initials: 'CB' },
            { id: '4', name: 'Christopher Johnson', title: 'Vicepresidente Desarrollo de Aplicaciones HCM', initials: 'CJ' },
          ];
          break;
        default:
          return [
            { id: '1', name: 'Chris Black', title: 'Oracle Cloud Infrastructure GTM Channel Director EMEA', initials: 'CB' },
            { id: '2', name: 'Christine Cooper', title: 'Senior Principal Escalation Manager', initials: 'CC' },
            { id: '3', name: 'Chris Benalamore', title: 'Area Business Operations Director EMEA & JAPAC', initials: 'CB' },
            { id: '4', name: 'Christopher Johnson', title: 'Vice-President HCM Application Development', initials: 'CJ' },
          ];
          break;
      }
    },
  },
};

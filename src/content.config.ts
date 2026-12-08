import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Le news si scrivono dal pannello Pages CMS (vedi .pages.yml).
// Se c'è una foto, servono la descrizione e la conferma del consenso:
// senza, la pubblicazione si blocca e il sito resta com'era.
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: z
    .object({
      title: z.string().min(3),
      date: z.coerce.date(),
      lang: z.enum(['it', 'en']),
      autore: z.string().min(2, 'Serve il nome di chi scrive la news'),
      riassunto: z.string().max(280).optional().nullable(),
      immagine: z.string().optional().nullable(),
      alt: z.string().optional().nullable(),
      consenso_foto: z.boolean().optional().nullable(),
      traduzione: z.string().optional().nullable(),
      // Video di YouTube da mostrare in fondo alla news: link (o codice) e titolo.
      video: z
        .array(z.object({ link: z.string().min(5, 'Serve il link del video'), titolo: z.string().min(2, 'Serve il titolo del video') }))
        .optional()
        .nullable(),
    })
    .superRefine((v, ctx) => {
      if (v.immagine) {
        if (!v.alt || v.alt.trim().length < 5) {
          ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['alt'], message: 'La foto ha bisogno di una descrizione.' });
        }
        if (v.consenso_foto !== true) {
          ctx.addIssue({ code: z.ZodIssueCode.custom, path: ['consenso_foto'], message: 'Manca la conferma del consenso per la foto.' });
        }
      }
    }),
});

// Opportunità aperte (mobilità, scambi, formazioni): si pubblicano dal pannello e compaiono in Partecipa fino alla scadenza.
const opportunita = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/opportunita' }),
  schema: z.object({
    title: z.string().min(3),
    lang: z.enum(['it', 'en']),
    tipo: z.string().min(2),
    luogo: z.string().optional().nullable(),
    date: z.string().optional().nullable(),
    eta: z.string().optional().nullable(),
    posti: z.string().optional().nullable(),
    scadenza: z.coerce.date(),
    link: z.string().url().optional().nullable(),
    descrizione: z.string().max(400).optional().nullable(),
    traduzione: z.string().optional().nullable(),
  }),
});

export const collections = { news, opportunita };

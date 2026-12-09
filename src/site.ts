// Metti DRAFT a false quando i testi sono verificati: sparisce la barra "versione di prova".
export const DRAFT = false;

// Profili social: compaiono nel piè di pagina e nella pagina Contatti.
export const SOCIAL = {
  instagram: 'https://www.instagram.com/itaka_aps/',
  youtube: 'https://www.youtube.com/@itaka_aps',
  facebook: 'https://www.facebook.com/profile.php?id=61597223555196',
};

// Indirizzo del modulo di iscrizione alla newsletter (per esempio la pagina del modulo di Brevo).
// Finché è vuoto, il pulsante della newsletter non compare.
export const NEWSLETTER_URL = '';

// Indirizzo del Google Form per la domanda di ammissione, nella forma
// https://docs.google.com/forms/d/e/.../viewform?embedded=true
// Finché è vuoto, la pagina Partecipa mostra l'invito a scrivere a ciao@itaka.space.
export const MEMBERSHIP_FORM_URL = 'https://docs.google.com/forms/d/e/1FAIpQLSc_x89VugQcQMdAFFATiZYofYeUsFhWKOUKJPZRl8oIKirXcA/viewform?embedded=true';

// Statistiche delle visite con GoatCounter (senza cookie, l'indirizzo IP non viene conservato).
// Inserisci il codice del sito, cioè la prima parte di https://CODICE.goatcounter.com.
// Finché è vuoto, lo script non viene caricato.
export const GOATCOUNTER = 'itaka';

import { site } from '../config/site';

/** Neutral line shown wherever an e-mail would be while site.supportEmail is null. */
export const noEmailLine = 'A contact address will be published here when the game launches.';

/** HTML for a contact reference inside running text. */
export const contactHtml = (): string =>
  site.supportEmail
    ? `<a href="mailto:${site.supportEmail}">${site.supportEmail}</a>`
    : noEmailLine;

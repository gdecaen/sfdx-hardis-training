/**
 * The Cloudity services box: the call to action at the foot of the home page, the Help page, the
 * three capstones and every badge page.
 *
 * It is the same block as the one of the sfdx-hardis documentation (its home page and feature
 * pages): the Cloudity logo, a title, two buttons, and the three things Cloudity offers around the
 * product. A lab only writes a marker where it goes, so the words live once per locale, under
 * `cloudityServices` in i18n/<locale>.json, and the links carry the campaign of the place:
 *
 *   <!-- cloudity-services: capstone-1 -->
 *
 * The box is plain HTML: Zensical copies it as it is, and site-theme/stylesheets/extra.css draws it.
 * No <strong> in it: lab pages paint bold text as the chip of a screen element.
 */

const MARKER = /^<!-- cloudity-services: ([a-z0-9-]+) -->$/gm;

/** The box for one place, in the words of one locale. `logo` is the logo path seen from the page. */
export function cloudityServicesBox({ s, campaign, logo }) {
  const words = s.cloudityServices;
  const utm = `utm_source=sfdx-hardis-training&utm_medium=referral&utm_campaign=${campaign}`;
  const steps = words.steps
    .map((step, index) => `<li><b>${index + 1}</b><span class="cl-step"><span class="cl-step-title">${step.title}</span>${step.text}</span></li>`)
    .join("\n");
  return [
    '<div class="cl-services" markdown="0">',
    "<div>",
    `<img class="cl-services-logo off-glb" src="${logo}" alt="Cloudity">`,
    `<p class="cl-services-title">${words.title}</p>`,
    `<p>${words.lead}</p>`,
    '<div class="cl-services-actions">',
    `<a class="cl-btn cl-btn--light" href="${words.contactUrl}?${utm}" target="_blank" rel="noopener">${words.contact}</a>`,
    `<a class="cl-btn cl-btn--ghost" href="${words.servicesUrl}" target="_blank" rel="noopener">${words.services}</a>`,
    "</div>",
    "</div>",
    `<ol class="cl-services-steps">\n${steps}\n</ol>`,
    "</div>"
  ].join("\n");
}

/** Replaces every marker of a page by its box. `logo` is the logo path seen from that page. */
export function expandCloudityServices(content, { s, logo }) {
  return content.replace(MARKER, (whole, campaign) => cloudityServicesBox({ s, campaign, logo }));
}

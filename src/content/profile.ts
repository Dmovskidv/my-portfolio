import type { Profile } from "../types";

/**
 * Confirmed profile details — spec.md section 2.1.
 *
 * TODO(owner): fill in the real contact details below before production.
 * Optional links must stay undefined (not fake values) so they are not rendered.
 */
export const profile: Profile = {
  name: "Dmitriy Dymovskiy",
  title: "Versatile Full Stack Developer",
  location: "Minsk, Belarus",
  summary:
    "I build modern web applications across the frontend and backend, working with JavaScript, TypeScript, React, and Node.js.",
  cvUrl: "/cv/Dmitriy_Dymovskiy_CV.pdf",

  // TODO(owner): set the confirmed email address.
  email: undefined,
  // TODO(owner): set the real LinkedIn profile URL.
  linkedinUrl: undefined,
  // TODO(owner): set the GitHub profile URL, if it should be displayed.
  githubUrl: undefined,
  // Optional professional photo, supplied by the owner later.
  photoUrl: undefined,
};

/** Short monogram used as a typography-led visual anchor until a photo is supplied. */
export const monogram = "DD";

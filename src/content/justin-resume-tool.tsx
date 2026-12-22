import { ResumeAvatar } from '@/components/resume-document/resume-sheets';
import { ResumeTool } from '@/components/resume-document/resume-tool';

import { JUSTIN_EXPERIENCE_NOTE, JUSTIN_MORE_ROLES, JUSTIN_MORE_ROLES_AFTER, JUSTIN_TOP_SKILLS, JUSTIN_HELD_BULLETS, JUSTIN_RESUME_FILE, JUSTIN_RESUME_PAGE, JUSTIN_RESUME_SHEETS, JUSTIN_SHEET_CONTACTS, JUSTIN_SHEET_TITLES, JUSTIN_SKILL_LINES } from './justin-resume-sheets';

/**
 * Justin's own resume tool (Dec 3 2026: "make this tool a separate tool just for me going forward ... to
 * optimize with GJ Resume Agent and GJ Copywriter Agent"), at #/resume/tool, on his machine and on the
 * live site (he asked for it there too). Nothing links to it: a visitor gets the two pages alone (#/resume).
 * Since Dec 15 2026 it is the "Master (live)" view of his application archive (applications/archive-page.tsx).
 */
export default function JustinResumeTool() {
  return (
    <div data-master-resume="">
      <ResumeTool
        data={JUSTIN_RESUME_SHEETS}
        contacts={JUSTIN_SHEET_CONTACTS}
        skillLines={JUSTIN_SKILL_LINES}
        titles={JUSTIN_SHEET_TITLES} mark={<ResumeAvatar />} experienceNote={JUSTIN_EXPERIENCE_NOTE} moreRoles={JUSTIN_MORE_ROLES} moreRolesAfter={JUSTIN_MORE_ROLES_AFTER} topSkills={JUSTIN_TOP_SKILLS}
        download={{ label: JUSTIN_RESUME_PAGE.download, ...JUSTIN_RESUME_FILE }}
        highlight={JUSTIN_RESUME_PAGE.highlight}
        held={JUSTIN_HELD_BULLETS}
        heldNote="These name people, investors or all of an agency's clients. The Resume Agent has name-free wording ready for each and needs a yes to change the master."
        sources={[
          { label: 'Two-page cut and marks', path: 'Resume-Master/resume-two-page-2026-12-03.md (GJ Resume Agent)' },
          { label: 'Master bullets', path: 'Resume-Master/master-experience.md (GJ Resume Agent)' },
          { label: 'Labels on this page', path: 'Profile and Team/portfolio-resume-page-copy-2026-12-03.md (GJ Copywriter Agent)' },
          { label: 'The PDF', path: 'public/Justin-Girard-Resume.pdf, printed from #/resume/print' },
        ]}
      />
    </div>
  );
}

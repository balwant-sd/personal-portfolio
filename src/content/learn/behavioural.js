// Behavioural: frameworks and prompts; the stories themselves are Balwant's own
const behavioural = {
  name: 'Behavioural',
  items: [
    {
      id: 'beh-star-method',
      kind: 'Concept',
      title: 'The STAR method',
      notes: [
        'STAR structures any "tell me about a time" answer: Situation (brief context), Task (your responsibility or goal), Action (what you did), Result (the outcome, ideally measurable, plus what you learned).',
        'Spend most of the time on Action, in the first person: what you decided and did, not just what "we" did. Keep Situation and Task to a sentence or two each.',
        'End with a result and a reflection: what changed, how you know, and what you would do differently. Interviewers listen for self-awareness as much as success.',
        'Prepare 6–8 real stories in advance and map each to several themes (leadership, conflict, failure, ownership, tight deadline, ambiguity), so one story can answer different questions.',
        'Aim for about two minutes per answer, and be ready for follow-up questions on the details.',
      ],
    },
    {
      id: 'beh-tell-me-about-yourself',
      kind: 'Question',
      title: '“Tell me about yourself”',
      notes: [
        'A 60–90 second pitch, not a CV walkthrough. A common shape: present (what you do now and your focus), past (the experience that led here and one or two highlights), future (why this role fits what you want next).',
        'Fill in from your own story: your current work as a co-founder and senior engineer; the domains you’ve built for; one example of leading delivery end to end; one example of a hard technical problem you solved; and why this particular role or company.',
        'Tailor it: for an engineering role lead with technical depth; for a lead or client-facing role lead with delivery and stakeholder work.',
        'Practise it out loud until it sounds natural, not memorised, and finish on something the interviewer can ask about.',
      ],
    },
    {
      id: 'beh-conflict-stakeholders',
      kind: 'Question',
      title: 'Conflict and difficult stakeholders',
      notes: [
        'Typical questions: "a disagreement with a client or teammate", "pushing back on scope or a deadline", "a stakeholder who kept changing requirements".',
        'What interviewers look for: you listened and understood the other side’s goal, you used data or options rather than opinions, you stayed calm and professional, and the relationship survived.',
        'Useful moves to show: clarifying the underlying need, offering trade-offs ("we can deliver X by Friday, or X and Y by the 20th"), writing decisions down, and escalating only after trying to resolve it directly.',
        'Prepare one story about disagreeing with a client and one about disagreeing with someone on your own team. Avoid stories where the other person is simply the villain.',
      ],
    },
    {
      id: 'beh-failure-learning',
      kind: 'Question',
      title: 'Failure and learning',
      notes: [
        'Typical questions: "a production incident you were involved in", "a missed deadline", "a decision that turned out wrong".',
        'Pick a real failure with real stakes, not a disguised strength. Own your part clearly, without blaming others.',
        'Spend the second half of the answer on what you did to recover, and especially what you changed afterwards (a process, a check, a habit) so it didn’t happen again.',
        'A production incident works well when you can show calm mitigation first, root-cause analysis next, and a lasting fix, such as better monitoring or a safer release process.',
      ],
    },
    {
      id: 'beh-leadership',
      kind: 'Question',
      title: 'Leadership: mentoring, delegating, delivering under pressure',
      notes: [
        'Typical questions: "how you mentored a junior developer", "how you delegate", "leading a team through a tight release", "a time you took ownership without being asked".',
        'Mentoring: show how you adapted to the person, gave them real ownership, and how they grew (with a concrete outcome).',
        'Delegating: match tasks to people’s strengths and growth goals, be clear about the outcome and the deadline, check in without micromanaging, and stay accountable for the result.',
        'Delivery under pressure: how you re-planned scope, protected quality on what mattered, communicated risks early to stakeholders, and kept the team’s morale.',
        'Use "I" for your actions and give the team credit for theirs; leadership answers are judged on how you made others effective.',
      ],
    },
  ],
}

export default behavioural

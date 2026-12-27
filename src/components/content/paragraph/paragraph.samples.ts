import type { Sample } from '../../../../spec-support/sample.ts';

export const samples: readonly Sample[] = [
  {
    name: 'Plain paragraph',
    html: '<p class="cf-paragraph cf-body-text">Each team runs its workloads in a project of its own. The project holds the resources, the service accounts, and the budget of the team, so the cost of one team never hides in the bill of another. The platform team reviews the list of projects every quarter. It closes a project when nobody has used it for 90 days and its owner agrees.</p>',
  },
  {
    name: 'With a link, code and strong text',
    html: '<p class="cf-paragraph cf-body-text"><strong>Batch processing now finishes 40 percent faster</strong> than on the old cluster. The gain comes from smaller machines that start only when work is waiting. To see which jobs ran last night, use <code>gcloud batch jobs list</code>. The <a href="#plan">migration plan</a> lists every step, names who does it, and says how to go back when a step fails.</p>',
  },
  {
    name: 'Several paragraphs in a row',
    html: '<div><p class="cf-paragraph cf-body-text">The move to the new organization starts in January. Teams move one at a time, and each team chooses its own weekend. During the move, the old project keeps running, so customers do not notice it.</p><p class="cf-paragraph cf-body-text">Before the move, each team checks three things: who owns the project, which systems call it, and which data it holds. The platform team helps with the first two. Only the team itself can answer the third.</p><p class="cf-paragraph cf-body-text">After the move, the old project stays for 30 days. Nothing writes to it in that time. When the team confirms that nothing is missing, the platform team deletes it and sends the final cost report.</p></div>',
  },
];

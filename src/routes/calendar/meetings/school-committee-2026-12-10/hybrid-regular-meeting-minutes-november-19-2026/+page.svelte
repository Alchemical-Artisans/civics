<script lang="ts">
  import { Router } from "$lib/router"

  const MEETING = "school-committee-2026-12-10"
  const ITEM = "hybrid-regular-meeting-minutes-november-19-2026"

  /** The sitting these minutes record, which is not the sitting approving them. */
  const NOVEMBER = "school-committee-2026-11-19"

  /** Every roll call in these minutes is the same eight members, in this order. */
  const EIGHT = [
    "Mrs. Basiliere",
    "Ms. Guerrero",
    "Mr. Morrow",
    "Ms. Rivera",
    "Mrs. Ryan-Ciardiello",
    "Dr. Story",
    "Dr. Grannemann",
    "Mayor Barrett",
  ]
</script>

{#snippet unanimous()}
  <table>
    <thead>
      <tr>
        <th scope="col">Member</th>
        <th scope="col">Vote</th>
      </tr>
    </thead>
    <tbody>
      {#each EIGHT as member (member)}
        <tr><td>{member}</td><td>Yes</td></tr>
      {/each}
    </tbody>
  </table>

  <p>
    8 members voted in the affirmative<br />
    0 members voted in the negative<br />
    0 members abstained
  </p>
{/snippet}

<h2>
  Haverhill Public Schools - School Committee<br />
  Hybrid Regular Meeting Minutes of
  <a href={Router.meeting(NOVEMBER)}>November 19, 2026</a>
</h2>

<p>
  Governor Healey has extended pandemic-related authorizations thereby allowing remote and hybrid
  meeting options for public bodies through June 30, 2027.
</p>

<p>
  Mayor Barrett read the following statement published for the record: those attending
  tonight&rsquo;s meeting should be aware that the meeting is being audio and video recorded by
  HCTV, Eagle Tribune and WHAV. Any audience members who wish to record any part of the meeting must
  inform the Chairperson who will announce the recording. This is to comply with the MA wiretap
  statute.
</p>

<h3>Roll Call.</h3>

<p>
  Mayor Barrett, Chairperson called the meeting to order (7:04 pm) and requested a roll call vote:
</p>

<table>
  <thead>
    <tr>
      <th scope="col">Member</th>
      <th scope="col">Roll call</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Mrs. Basiliere</td><td>Present (in-person)</td></tr>
    <tr><td>Mr. Brown</td><td>Absent</td></tr>
    <tr><td>Ms. Collins</td><td>Absent</td></tr>
    <tr><td>Ms. Guerrero</td><td>Present (in-person)</td></tr>
    <tr><td>Mr. Morrow</td><td>Present (in-person)</td></tr>
    <tr><td>Ms. Rivera</td><td>Present (in-person)</td></tr>
    <tr><td>Mrs. Ryan-Ciardiello</td><td>Present (in-person)</td></tr>
    <tr><td>Mrs. Sapienza Donais</td><td>Absent</td></tr>
    <tr><td>Dr. Story</td><td>Present (in-person)</td></tr>
    <tr><td>Dr. Grannemann</td><td>Present (in-person)</td></tr>
    <tr><td>Mayor Barrett</td><td>Present (in-person)</td></tr>
  </tbody>
</table>

<p>The Pledge of Allegiance was recited by all in attendance.</p>

<p>
  Mayor Barrett announced that Gifting and Vote on acceptance of Golden Hill Playground (as
  referenced in the MOU) would be taken out of order due to the attendance of parents and children.
</p>

<p>
  Superintendent Marotta welcomed the families in attendance and introduced July Perez, Director of
  Operations and former principal, to report on the playground safety evaluation. Following the
  update, families and children were invited to share comments and celebrate the positive news.
</p>

<p>
  Director of Operations July Perez reported that the playground successfully passed its final
  safety inspection, conducted by an independent, nationally certified inspector. He noted that
  testing at 27 locations confirmed that the synthetic surface and protective padding met both
  impact absorption and head injury safety standards, with no failures.
</p>

<p>
  Playground Organizers Brittany Safy and Karina Larson thanked the hundreds of volunteers,
  families, staff, students and community partners who contributed to the project. Ms. Larson
  emphasized the importance of community collaboration, perseverance, creative problem-solving and
  thinking outside the box when facing challenges.
</p>

<p>
  The Superintendent and School Committee members commended the committee&rsquo;s fundraising
  efforts, dedication and accomplishments, recognizing the project as an example of community
  strength.
</p>

<p>
  Dr. Marotta outlined the next steps: School Committee acceptance of the playground, followed by
  <a href={Router.meetingItem("city-council-2026-12-01", "golden-hill-playground-gift")}>
    City Council approval to transfer ownership to the City of Haverhill</a
  >, allowing public access beyond school hours. A ribbon-cutting celebration will follow the
  approval process.
</p>

<p>
  Mrs. Basiliere praised the Golden Hill Playground Committee for its perseverance, hard work and
  community collaboration, highlighting the project as an inspiring example for students. She
  offered a personal reflection on her work on the playground, &ldquo;can&rsquo;t wait to bring my
  grandson to the playground to show him the fence that Grammy built and the hole that Grammy fell
  into&rdquo;.
</p>

<p>
  Mayor Barrett commended the playground committee for its successful fundraising, volunteer
  efforts, and extensive community outreach.
</p>

<p>
  Ms. Rivera praised the playground committee&rsquo;s perseverance, dedication and community
  collaboration, recognizing its members as positive role models for students and an inspiring
  example of overcoming challenges.
</p>

<p>
  A motion was made by Mrs. Basiliere to accept the completed Golden Hill Elementary School
  Playground as a gift from the Haverhill Community Playground Committee. Mr. Morrow seconded the
  motion. The mayor requested a roll call vote with the following results:
</p>

{@render unanimous()}

<h3>
  Student Advisory Council Report &ndash; Melissa Deferia, Student Council Secretary representing
  Ben Ellis.
</h3>

<p>
  Melissa reported highlighted recent academic and athletic accomplishments at Haverhill High
  School.
</p>

<ul>
  <li>
    MCAS Celebration: 178 students were recognized for meeting or exceeding expectations or
    improving by a full achievement category. Students enjoyed refreshments, donated prizes and
    trampoline park passes. Those improving by a full category received $25 Amazon gift cards. The
    Class of 1980 and local businesses supported the celebration.
  </li>
  <li>
    National Honor Society: 65 students joined the National Honor Society, with 105 total inductions
    across academic honor societies.
  </li>
  <li>
    Swimming and Diving: The girls&rsquo; team placed third at the state championships, earning
    individual and relay state titles and runner-up finishes.
  </li>
  <li>
    Cross Country: The girls won the MVC championship, and Mike Maguire was named MVC Coach of the
    Year.
  </li>
  <li>Girls&rsquo; Soccer: Captured the MVC Division II regular-season championship.</li>
  <li>
    Cheerleading: Won the MVC championship, placed fifth at regionals and advanced to the state
    championship.
  </li>
  <li>Unified Basketball: Went undefeated at the conference jamboree.</li>
  <li>
    Football: Recorded its best season in over a decade, finishing the regular season 5&ndash;3,
    ranking tenth in the state and advancing to the state quarterfinals.
  </li>
  <li>Volleyball: Qualified for the state tournament with a 10&ndash;7 record.</li>
  <li>Winter sports were scheduled to begin Monday, November 30.</li>
</ul>

<h3>Public Comment (In-person &amp; Remote).</h3>

<p>
  Mr. Peter Yannakoreuas, (in-person) reiterated concerns regarding parental access to curriculum,
  religious disrespect, a Supreme Court decision, and alleged student safety violations and
  financial misconduct. He referenced a previous letter restricting his access to City Hall and
  criticized the mayor for not responding to his questions. Mr. Yannakoreuas stated that he would
  continue attending meetings until his longstanding concerns were addressed by the committee.
</p>

<p>
  Mr. Barry Davis, President of the Haverhill Education Association (HEA) - in-person, introduced
  Constantino Middle School staff who were present to raise safety concerns regarding the November 4
  gas leak and evacuation. He reminded the School Committee that its practice of not responding to
  public comment was self-imposed and encouraged members to ask questions or engage in discussion.
  Davis stated that, under Robert&rsquo;s Rules of Order, the Committee could suspend its rules by a
  two-thirds vote to discuss the matter despite it not being on the agenda. He requested that any
  decision to add the discussion be made immediately following public comment so staff would know to
  remain for the discussion
</p>

<p>
  Ms. Maria Consentino, Haverhill resident and staff member expressed concerns (speaking on behalf
  of staff) regarding the handling of the November 4, 2026, gas leak and evacuation. She reported
  repeated verbal and written notifications of gas odors dating back to September, inadequate
  administrative response, and health concerns among employees. Ms. Consentino also cited delayed
  evacuation, conflicting directions, inadequate communication, unsafe evacuation locations, and
  discrepancies in student accountability despite assurances communicated to families. She requested
  a timely, independent investigation to establish an accurate timeline, identify communication and
  procedural failures, ensure transparency, and address student and staff safety concerns. Ms.
  Consentino emphasized that their intent was not to assign blame but to ensure accountability and
  prevent future incidents.
</p>

<p>
  Ms. Andrea Watson, (remote) offered comments on the Tilton School. She expressed opposition to the
  potential closure of Tilton School, emphasizing the importance of neighborhood schools,
  educational continuity, and community stability. Ms. Watson cited 2025&ndash;2026 DESE data,
  reporting an enrollment of 478 students, including:
</p>

<ul>
  <li>Low-income students: 74.3%</li>
  <li>High-needs students: 82.2%</li>
  <li>Students with disabilities: 17.6%</li>
  <li>English learners: 29.3%</li>
</ul>

<p>
  Ms. Watson urged the Committee to reconsider the potential closure, provide greater justification,
  and consider the impact of relocating hundreds of vulnerable students. She emphasized that
  enrollment fluctuates, future population growth should be considered, and decisions should
  prioritize students&rsquo; long-term educational needs. Ms. Watson also praised the community
  playground project as an example of community collaboration and concluded by encouraging
  respectful treatment of Mayor Barrett.
</p>

<p>
  A motion was made by Mr. Morrow to suspend the rules to discuss the recent Consentino gas link and
  next steps. Mrs. Ryan-Ciardiello seconded the motion. The mayor requested a roll call vote with
  the following results:
</p>

{@render unanimous()}

<p>Mr. Morrow requested a response from the district.</p>

<p>
  Superintendent Marotta acknowledged communication failures and confusion during the November 4
  evacuation, including conflicting directions regarding evacuation locations and reentry into the
  building. She reported that vendors had previously investigated odor complaints without
  identifying a gas leak. Initial fire department readings also did not detect gas. The
  superintendent stated, however, out of caution, the gas company was called and identified
  improperly tightened boiler fittings causing a minor leak; the fittings were tightened, and all
  other fittings throughout the building were inspected. Dr. Marotta noted that several
  representatives (construction company, facilities department, fire department and gas company),
  believed the persistent odor was associated with glycol rather than natural gas. She reported the
  following corrective actions and ongoing efforts, such as:
</p>

<ul>
  <li>
    conducted debriefings with vendors, school safety teams, police, fire officials, and the
    citywide safety team.
  </li>
  <li>Reviewed evacuation procedures and identified areas requiring improvement.</li>
  <li>committed to continued emergency drills and improved communication.</li>
  <li>
    continued addressing outstanding building deficiencies, including cooling issues and
    inconsistently functioning classroom emergency call buttons.
  </li>
</ul>

<p>
  Mayor Barrett expressed concern regarding the improperly tightened fittings and questioned whether
  additional building systems required inspection and whether evacuation protocols had been reviewed
  by the appropriate parties.
</p>

<p>
  The superintendent acknowledged the communication shortcomings, recognized the concerns of
  students and staff, and committed to improving emergency response procedures.
</p>

<p>
  Mrs. Basiliere emphasized the importance of public health and safety while cautioning against
  drawing conclusions about the level of danger without sufficient evidence. She distinguished the
  reported glycol odor from the subsequently discovered gas leak and questioned whether the minor
  leak had posed an immediate safety risk. Mrs. Basiliere expressed concern regarding the
  contractors&rsquo; failure to properly secure and inspect the fittings, the lack of urgency in
  addressing staff complaints, and the district&rsquo;s reliance on contractors&rsquo; assessments
  without adequate follow-up. She identified the failure to communicate investigation findings back
  to staff as a significant shortcoming requiring correction.
</p>

<p>
  Superintendent Marotta and Mayor Barrett acknowledged that Mr. Stephen Dorrance, Director of
  Facilities was present online during the meeting and wished to offer some remarks.
</p>

<p>
  Mr. Dorrance clarified that three minor natural gas leaks were identified&mdash;two involving
  internal boiler fittings and one involving a water heater; all three were repaired, and he stated
  that, in his assessment, the leaks did not pose a significant safety risk. He stated that further
  investigation identified sewer gas escaping through ten dry floor drain traps in the boiler room
  as the source of the persistent odor, rather than glycol or natural gas. The facilities director
  outlined that the traps were filled with fluid to prevent further sewer gas infiltration. Mr.
  Dorrance expressed confidence that the issue had been resolved and offered to provide expert
  documentation supporting his findings.
</p>

<p>Regarding communication and response procedures, Mr. Dorrance explained that:</p>

<ul>
  <li>Facilities had more than 255 outstanding maintenance tickets, prioritized by urgency.</li>
  <li>The November 4 maintenance ticket was not submitted as an emergency.</li>
  <li>A direct emergency phone call would have prompted an immediate response.</li>
  <li>
    He could not confirm how on-site contractors had investigated earlier complaints or explain the
    communication breakdown.
  </li>
</ul>

<p>
  The facilities director acknowledged the HEA&rsquo;s request for an independent investigation and
  offered to provide available information and expert findings.
</p>

<p>
  Dr. Marotta supported hiring an independent firm to evaluate the building and share its findings
  with staff and the public to restore confidence in school safety. Although she indicated that a
  formal motion was unnecessary, Mr. Davis requested a recorded vote demonstrating the
  Committee&rsquo;s support for staff.
</p>

<p>
  Ms. Guerrero questioned what measures were being taken to address communication failures. Dr.
  Marotta reported ongoing work with emergency response teams, additional training, and districtwide
  improvements to emergency procedures.
</p>

<p>
  Mr. Davis clarified that the HEA&rsquo;s primary concern was investigating communication failures,
  including who knew what, when they knew it, and why information was not promptly shared with
  staff.
</p>

<p>
  Mayor Barrett supported investigating both the building&rsquo;s safety concerns and communication
  failures, noting the differing explanations involving glycol, natural gas, and sewer gas.
</p>

<p>
  Dr. Story emphasized the need to formalize districtwide communication protocols, clarify
  responsibilities and the chain of command, and ensure accountability.
</p>

<p>
  A motion was made by Ms. Rivera to conduct an independent investigation into both the building
  safety concerns at Consentino School and the associated communication failures. Mr. Morrow
  seconded the motion. The mayor requested a roll call vote with the following results:
</p>

{@render unanimous()}

<h3>HHS PRISM Literacy Grant Update.</h3>

<p>
  Ms. Jennifer Peterson, ELA Supervisor delivered an update on the Partnership for Reading Success
  in Massachusetts (PRISM) grant, awarded to Haverhill High School in spring 2025. She related that
  the new English curriculum was implemented in grades 9 and 10 last year and expanded to most grade
  11 and 12 classes this year.
</p>

<p>
  Ms. Peterson recognized Joyce Kimani, Dean of Humanities and ninth- and tenth-grade English
  teachers Dorian Oberstein and Zach Colton who joined the presentation to share beginning-of-year
  data and implementation highlights. Ms. Peterson related the district&rsquo;s literacy vision
  emphasizes developing accurate, fluent readers and critical thinkers through high-quality
  instruction for all students.
</p>

<p>
  Ms. Peterson presented progress on the implementation of the Odell English Language Arts (ELA)
  curriculum through the PRISM grant, awarded in spring 2025. Grades 9 and 10 began implementation
  during the 2025&ndash;2026 school year, with expansion to grades 11 and 12 this year. She noted
  that the curriculum promotes equitable learning experiences, consistent grade-level expectations,
  vertical alignment, literacy development, critical thinking, and college and career readiness.
  Additionally, Ms. Peterson stated that common instructional materials allow teachers to spend more
  time analyzing student performance and addressing learning needs rather than developing units from
  scratch.
</p>

<p>Data and Instructional practices offered by Ms. Peterson:</p>

<ul>
  <li>
    In partnership with TNTP, beginning-of-year walkthroughs were conducted in 13 classrooms across
    grades 9&ndash;12, focusing on high-quality texts, standards-aligned questions and tasks, and
    student ownership of learning.
  </li>
  <li>
    100% of surveyed leaders agreed or strongly agreed that teachers regularly analyze data to
    inform ELA instruction, surpassing the improvement goal.
  </li>
  <li>
    67% of observed classrooms demonstrated active student engagement with high-quality texts during
    brief walkthroughs.
  </li>
  <li>
    Monthly ELA walkthroughs, individualized teacher feedback, and professional development continue
    to support implementation.
  </li>
</ul>

<p>Grade 9 Curriculum implementation provided by Dorian Oberstein:</p>

<ul>
  <li>
    Grade 9 Implementation Improvements: Significant progress was reported during the second year of
    implementation, including increased Professional Learning Community (PLC) time for collaborative
    planning, student work analysis, and data-driven instruction.
  </li>
  <li>
    Teacher Feedback &amp; Classroom Impact: Teachers noted improvements in student writing quality,
    perseverance, independent learning, and consistency in academic expectations. Instruction is
    becoming increasingly aligned with culminating assessments, as teachers leverage prior-year
    performance data to anticipate student needs and adjust instructional supports accordingly.
  </li>
  <li>
    Curriculum Overview: The Grade 9 curriculum currently includes foundational reading and writing
    such as: The Book of Unknown Americans; Animal Farm; Romeo and Juliet and, an independent
    research presentation.
  </li>
  <li>
    Next Steps: moving forward, key focus areas will include maintaining consistent instructional
    pacing, strengthening alignment with culminating assessments, and gradually reducing
    instructional scaffolds to foster greater student independence and resilience.
  </li>
</ul>

<h4>Grade 10 Curriculum Update &ndash; Zach Colton.</h4>

<p>
  Mr. Colton reported similar progress in tenth grade, highlighting increased student engagement
  with high-quality texts and continued development of instructional practices during the second
  year of implementation, such as:
</p>

<ul>
  <li>
    Continued progress in the second year of the Odell curriculum, with increased emphasis on
    rigorous questions and tasks, complex thinking, and student ownership of learning.
  </li>
  <li>
    Additional Professional Learning Community (PLC) time and professional development have enabled
    teachers to collaboratively assess student work, establish consistent grading expectations,
    provide meaningful feedback, and refine instructional practices.
  </li>
  <li>
    Students demonstrated increased engagement, creativity, and academic rigor through research
    presentations, analytical essays, group discussions, and comparative text analysis.
  </li>
  <li>The tenth-grade curriculum includes:</li>
  <li>Foundations Unit: Ethical perspectives and contemporary dilemmas.</li>
  <li>
    Hamilton: Legacy, immigration, figurative language, artistic license, and analysis of historical
    sources.
  </li>
  <li>
    The Immortal Life of Henrietta Lacks: Biomedical ethics, public health, and healthcare
    disparities.
  </li>
  <li>Antigone: Civil disobedience, ethics, and loyalty.</li>
  <li>Application Unit: Independent research and presentations.</li>
  <li>
    From November 3&ndash;5, teachers participated in TNTP&rsquo;s Good to Great improvement
    training, which included collaborative lesson planning, classroom observations, feedback, and
    implementation of instructional improvements.
  </li>
</ul>

<p>
  Mr. Colton emphasized that increased teacher confidence and mastery of the curriculum have
  strengthened instructional practices, student engagement, independence, and ownership of learning.
</p>

<p>
  ELA Supervisor Peterson outlined ongoing implementation support, including TNTP walkthroughs,
  monthly leader meetings, curriculum council discussions, data collection, and continuous
  professional development. Increased student engagement, collaborative learning, and success with
  challenging literature were highlighted, and the superintendent commended teachers for their
  dedication.
</p>

<p>
  The superintendent commended teachers for their dedication and significant progress in
  implementing the new curriculum.
</p>

<p>
  Dr. Story supported curriculum alignment while raising questions on teacher autonomy, balancing
  literacy with literature, academic rigor for advanced learners, building teacher buy-in, and
  whether complete books are being read.
</p>

<p>
  Mr. Colton raised concerns about reduced library resources and advocates for reinstating formal
  independent and summer reading programs.
</p>

<p>Ms. Oberstein confirmed the Odell curriculum uses full-length texts, including:</p>

<ul>
  <li>Grade 9: The Book of Unknown Americans, Animal Farm, Romeo and Juliet</li>
  <li>Grade 10: Hamilton, The Immortal Life of Henrietta Lacks, Antigone</li>
  <li>Grade 11: Friday Night Lights, Beloved, The Great Gatsby</li>
</ul>

<p>
  Additionally, she noted that the grade 12 curriculum includes In the Time of the Butterflies,
  Frankenstein, and a unit on artificial intelligence. Teachers retain flexibility in selecting
  instructional approaches within the Odell curriculum, addressing concerns regarding teacher
  autonomy.
</p>

<p>
  Dr. Grannemann emphasized the importance of independent reading, library resources, and
  opportunities for students to strengthen reading and writing skills beyond classroom instruction.
</p>

<p>
  Ms. Peterson explained that Odell provides supplemental text sets for independent reading and
  plans to expand these resources annually. She concluded with an emphasis on student ownership,
  independent learning, and encouraging reading outside the classroom.
</p>

<p>The Committee thanked the presenters for their work.</p>

<h3>
  John Greenleaf Whittier School Building Project (including a schedule update and the presentation
  of the educational plan, which requires a vote of the school committee).
</h3>

<p>
  Superintendent Margaret Marotta, Tom Hengelsberg of Dore + Whittier Architects, and Joe Lynch,
  Owner&rsquo;s Project Manager with CHA Consulting, presented an update on the J.G. Whittier School
  building project and the educational plan requiring School Committee approval.
</p>

<p>
  Dr. Marotta emphasized that approval of the educational plan is one step in the Massachusetts
  School Building Authority (MSBA) process and does not constitute approval of a preferred building
  option, school closure, attendance boundary changes, construction funding, or project budget. The
  plan demonstrates that the district has thoroughly evaluated the educational needs associated with
  each proposed school configuration.
</p>

<h4>Proposed Building Alternatives</h4>

<p>
  The superintendent reported that ten (10) alternatives are being evaluated, including an
  MSBA-required repair-only option and nine addition/renovation or new construction alternatives
  across three enrollment configurations:
</p>

<table>
  <thead>
    <tr>
      <th scope="col">Grade Configuration</th>
      <th scope="col">Enrollment</th>
      <th scope="col">District Impact</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Grades 5&ndash;8</td>
      <td>745</td>
      <td>Tilton remains open; elementary school configurations remain unchanged.</td>
    </tr>
    <tr>
      <td>Grades 4&ndash;8</td>
      <td>1,045</td>
      <td>Tilton closes in its current form; some elementary schools become K&ndash;3.</td>
    </tr>
    <tr>
      <td>Grades 3&ndash;8</td>
      <td>1,325</td>
      <td>Tilton closes in its current form; some elementary schools become K&ndash;2.</td>
    </tr>
  </tbody>
</table>

<p>
  She related that the repair-only option would address existing building conditions and code
  requirements without improving educational spaces and may not qualify for MSBA funding if it fails
  to meet the district&rsquo;s educational needs.
</p>

<h4>Existing Building Conditions</h4>

<p>
  Regarding the school&rsquo;s history, Dr. Marotta explained that the Whittier School, constructed
  in 1957, has experienced significant roof and steam system leaks, overcrowding, inadequate
  instructional spaces, and aging infrastructure. She commented that portable classrooms were added
  to accommodate enrollment. Additionally, the superintendent stated the building lacks appropriate
  science laboratories, small-group instructional spaces, and adequate facilities for specialized
  student services.
</p>

<p>
  Regarding the Tilton School, Dr, Marotta stated that the school was constructed in the 1890s,
  faces similar challenges, including aging infrastructure, accessibility concerns, overcrowding, an
  undersized gymnasium and cafeteria, and limited instructional space. She indicated that the MSBA
  suggested exploring a combined project to address both schools&rsquo; needs and reduce the
  financial burden of successive building projects.
</p>

<h4>Educational Plan and Programming</h4>

<p>
  Dr. Marotta clarified that the educational plan establishes a comprehensive vision across all nine
  educational alternatives, emphasizing:
</p>

<ul>
  <li>
    Smaller, age-appropriate learning communities with separate wings, floors, or instructional
    areas.
  </li>
  <li>
    Developmentally appropriate scheduling and interdisciplinary middle school teaching teams.
  </li>
  <li>
    Protected time for reading and mathematics interventions without sacrificing core instruction.
  </li>
  <li>Integrated counseling, special education, and small-group instructional spaces.</li>
  <li>
    Dedicated science laboratories and enhanced technology, arts, music, physical education, and
    outdoor facilities.
  </li>
  <li>Space for the potential restoration of middle school world language programs.</li>
  <li>Expanded specialized programming to allow students to attend their neighborhood schools.</li>
  <li>Expansion of the community school model currently operating at Nettle and Consentino.</li>
</ul>

<h4>Financial Considerations and Next Steps</h4>

<p>
  Dr. Marotta noted that the district&rsquo;s current MSBA reimbursement rate is approximately 78%,
  representing substantial financial assistance to the community. She noted that further evaluation
  will include conceptual cost comparisons, educational benefits, renovation versus new
  construction, construction phasing, site access, wetlands, utilities, athletic fields, student
  impacts, and long-term implications for districtwide enrollment, facilities, and operations.
</p>

<p>
  Superintendent Marotta stated an informational meeting at the Tilton School was announced for
  November 30 to provide additional information and encourage community discussion, with the
  selection of a preferred alternative is anticipated in late spring following further analysis and
  public engagement. Dr. Marotta maintained the overall building project is expected to take
  approximately five years from start to completion.
</p>

<p>
  Mr. Hengelsberg outlined additional considerations, including educational quality, enrollment
  capacity, renovation versus new construction, construction phasing, site conditions, utilities,
  student impacts, project costs, MSBA reimbursement, and long-term implications for districtwide
  grade configurations, school assignments, facilities, and operations. He stressed the importance
  of balancing financial considerations with the community&rsquo;s emotional attachment to
  neighborhood schools was acknowledged by the team.
</p>

<p>Mr. Hengelsberg reviewed the anticipated project timeline which includes:</p>

<table>
  <thead>
    <tr>
      <th scope="col">Milestone</th>
      <th scope="col">Projected Timeline</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Preliminary Design Program submission to MSBA</td><td>Upcoming</td></tr>
    <tr><td>Review of preliminary cost estimates</td><td>Following Thanksgiving break</td></tr>
    <tr><td>Preferred alternative selection</td><td>April 22, 2027</td></tr>
    <tr><td>MSBA Board review of preferred solution</td><td>June 30, 2027</td></tr>
    <tr><td>Community vote</td><td>Spring 2028</td></tr>
    <tr><td>Detailed design</td><td>Approximately one year</td></tr>
    <tr><td>Construction</td><td>Approximately two years</td></tr>
    <tr><td>Building occupancy</td><td>2031</td></tr>
  </tbody>
</table>

<h4>Educational Plan Approval</h4>

<p>
  Dr. Marotta requested approval of the educational plan for submission to the MSBA, allowing the
  project to advance to further evaluation of costs, designs, and community impacts.
</p>

<p>
  Dr. Grannemann moved to approve the J.G. Whittier educational plan, noting that it reflects
  current educational practices while addressing Haverhill&rsquo;s specific needs. Mrs. Basiliere
  seconded the motion.
</p>

<h4>School Committee Discussion</h4>

<p>
  Mr. Morrow questioned the process for narrowing the alternatives and the School Committee&rsquo;s
  role in selecting the preferred option.
</p>

<p>
  Mr. Lynch clarified that the School Building Committee would make the final selection following
  technical evaluations, public meetings, and community input.
</p>

<p>
  Mr. Morrow expressed significant concern regarding community opposition to the potential closure
  of Tilton School and questioned the merit of advancing alternatives that may lack community and
  School Committee support.
</p>

<p>
  Mr. Lynch explained that the MSBA requires consideration of all designated alternatives and that
  failure to approve the educational plan would halt the entire project. He remarked that continuing
  the process preserves the opportunity to explore solutions for Tilton while maintaining
  eligibility for substantial state reimbursement. Mr. Lynch said the alternatives will be evaluated
  using weighted criteria, including educational suitability, site conditions, building design, and
  sustainability. He explained that the School Building Committee will determine the weighting of
  these criteria, which could include the importance of maintaining Tilton School.
</p>

<p>
  Mrs. Basiliere acknowledged the emotional connection to neighborhood schools but emphasized that
  decisions should prioritize students&rsquo; educational needs. She also requested clarification
  regarding the School Building Committee&rsquo;s membership.
</p>

<p>
  Mr. Lynch reviewed the committee&rsquo;s MSBA-prescribed composition, which includes municipal
  officials, district administrators, educators, and community professionals as outlined below:
</p>

<table>
  <tbody>
    <tr>
      <td>SBC member who is MCPPO certified*</td>
      <td>Steve Bucuzzo, Purchasing Director/CPO</td>
    </tr>
    <tr>
      <td>Local Chief Executive Officer</td>
      <td>Melinda Barrett, Mayor/(SBC Chairperson)</td>
    </tr>
    <tr>
      <td>School Committee Member (minimum of one)</td>
      <td>Penelope Guerrero, School Committee Member</td>
    </tr>
    <tr>
      <td>Superintendent of Schools</td>
      <td>Margaret Marotta, Superintendent of Schools &amp; SBC Vice Chairperson</td>
    </tr>
    <tr>
      <td>Local Official responsible for Building Maintenance</td>
      <td>Stephen Dorrance, Director of Facilities</td>
    </tr>
    <tr>
      <td>Representative of Office authorized by law to construct school buildings</td>
      <td>Melinda Barrett, Mayor &amp; (SBC Chairperson</td>
    </tr>
    <tr>
      <td>School Principal</td>
      <td>Kevin Higginbottom, Principal</td>
    </tr>
    <tr>
      <td>Member knowledgeable in educational mission and function of facility</td>
      <td>Bonnie Antkowiak, Assistant Superintendent</td>
    </tr>
    <tr>
      <td>Member knowledgeable in educational mission and function of facility</td>
      <td>Mariclare Hamel, Grade 6 English Language Arts Specialist/JG Whittier</td>
    </tr>
    <tr>
      <td>Local budget official or member of local finance Committee</td>
      <td>Angel Perkins, City CFO</td>
    </tr>
    <tr>
      <td>Members of community with architecture, engineering and/or construction experience</td>
      <td>Paul A Bergman PE<br />Bergman &amp; Associates Inc., Engineers</td>
    </tr>
    <tr>
      <td>Other: Please provide brief background info/expertise</td>
      <td>Clancy Main, Haverhill Public Schools CFO</td>
    </tr>
    <tr>
      <td>City Councilor</td>
      <td>Colin LePage, City Councilor</td>
    </tr>
  </tbody>
</table>

<p>
  Dr. Marotta offered that a request to add another teacher to ensure representation from both
  Tilton and Whittier will require MSBA approval.
</p>

<p>
  Ms. Guerrero acknowledged her personal connection to Tilton and emphasized the importance of
  continued public engagement, ensuring residents understand the alternatives, timelines, and
  potential impacts before a preferred option is selected.
</p>

<h4>Community Outreach</h4>

<p>
  Mr. Hengelsberg reaffirmed its commitment to extensive community engagement through informational
  meetings, visual presentations, multilingual materials, website updates, and social media. He
  reported that an informational session is scheduled for November 30 at Tilton, with additional
  sessions planned, including at Consentino.
</p>

<p>
  Dr. Marotta reiterated that the educational plan approval is necessary to maintain the MSBA
  timeline and does not constitute approval of a specific building alternative or school closure.
</p>

<p>
  Mayor Barrett allowed Ms. Kimberly Tilton Arahovites, a Haverhill resident/opponent to the closure
  of Tilton School to offer comments at this time. She echoed Mr. Morrow&rsquo;s concerns regarding
  the School Committee&rsquo;s and public&rsquo;s limited role in selecting the final building
  option. Ms. Tilton Arahovites requested a formal commitment from the Building Committee to
  consider input from the entire School Committee and community before making any decision affecting
  Tilton School.
</p>

<p>
  She expressed concern that approving the educational plan would relinquish the School
  Committee&rsquo;s decision-making authority to the Building Committee without a public vote or
  hearing before the full School Committee. Ms. Tilton Arahovites reported collecting more than 500
  online petition signatures opposing Tilton&rsquo;s closure and indicated that efforts would
  continue. She urged the Committee to negotiate a more inclusive decision-making process,
  emphasizing transparency, public participation, and fairness to taxpayers, families, and students.
</p>

<p>
  Superintendent Marotta clarified that a future debt exclusion vote would likely provide residents
  an opportunity to approve or reject project funding.
</p>

<p>
  Mayor Barrett emphasized that approving the educational plan was a required step in the MSBA
  process, preserving eligibility for nearly 80% reimbursement and allowing continued evaluation of
  all three building options.
</p>

<p>
  Dr. Marotta stated that withdrawing from the process would require reapplication and potentially
  delay construction by three to four years, moving the anticipated completion date from 2031 to
  2035. She also noted that delays could affect the timeline for replacing Tilton School.
  Superintendent Marotta reiterated that approval of the educational plan does not determine
  Tilton&rsquo;s future but allows the project to advance through the MSBA process. She specified
  that additional public meetings will provide opportunities for community input. The superintendent
  explained a potential debt exclusion vote would ultimately allow residents to determine whether to
  support project funding. Dr. Marotta explained that failure to approve the educational plan would
  require restarting the MSBA application process, potentially delaying projected school occupancy
  from 2031 to 2035 and jeopardizing access to substantial state reimbursement.
</p>

<p>
  Restating of Motion: Dr. Grannemann moved to approve the J.G. Whittier educational plan for
  submission to the MSBA, seconded by Mrs. Basiliere. The mayor requested a roll call vote with the
  following results:
</p>

<table>
  <thead>
    <tr>
      <th scope="col">Member</th>
      <th scope="col">Vote</th>
    </tr>
  </thead>
  <tbody>
    <tr><td>Mrs. Basiliere</td><td>Yes</td></tr>
    <tr><td>Ms. Guerrero</td><td>Yes</td></tr>
    <tr><td>Mr. Morrow</td><td>Present</td></tr>
    <tr><td>Ms. Rivera</td><td>No</td></tr>
    <tr><td>Mrs. Ryan-Ciardiello</td><td>Yes</td></tr>
    <tr><td>Dr. Story</td><td>Yes</td></tr>
    <tr><td>Dr. Grannemann</td><td>Yes</td></tr>
    <tr><td>Mayor Barrett</td><td>Yes</td></tr>
  </tbody>
</table>

<p>
  6 members voted in the affirmative<br />
  1 member voted in the negative<br />
  1 member voted present<br />
  0 members abstained
</p>

<h3>School Committee Reports/Communications.</h3>

<h4>Ms. Rivera: Introduction of Ms. Kimberly Tilton Arahovites regarding Tilton School.</h4>

<p>
  Prior to Ms. Tilton Arahovites comments, the mayor noted that the city solicitor disagreed with
  Ms. Tilton Arahovites&rsquo; assertion regarding the property&rsquo;s reversion to her family and
  indicated that the School Committee&rsquo;s attorney advised limiting discussion on the matter.
</p>

<p>
  Ms. Tilton Arahovites, an attorney and descendant of the family that donated the land, disputed
  the city solicitor&rsquo;s interpretation. She maintained that the original deed established
  conditions requiring the property to remain a public school and indicated that her family may
  pursue establishing a trust to preserve its intended use.
</p>

<p>
  Ms. Tilton Arahovites strongly opposed the potential closure of Tilton School, emphasizing the
  following:
</p>

<p>Individualized education:</p>

<ul>
  <li>
    Smaller schools allow teachers to develop meaningful relationships with students, identify
    learning difficulties, and provide targeted support.
  </li>
  <li>
    Student safety and belonging: familiar environments promote stability, reduce anxiety, and help
    prevent students from being overlooked.
  </li>
  <li>
    Community connections: neighborhood schools foster relationships among families, educators, and
    community members.
  </li>
  <li>
    Historical significance: Tilton School was established to educate children of immigrant families
    and provide opportunities for academic and personal success.
  </li>
  <li>
    School size and building age: newer and larger facilities do not necessarily guarantee better
    educational outcomes.
  </li>
</ul>

<p>
  Ms. Tilton Arahovites reiterated concerns regarding the Building Committee&rsquo;s final
  decision-making authority and the limited influence of the School Committee and community.
</p>

<p>
  Ms. Tilton Arahovites formally requested notification of all upcoming meetings concerning Tilton
  School and stated that her family would continue advocating for its preservation as a public
  neighborhood school.
</p>

<p>
  Ms. Rivera thanked Ms. Tilton Arahovites for sharing her experiences and perspective with the
  Committee and the public.
</p>

<h3>Subcommittee Reports.</h3>

<h4>
  Mrs. Sapienza Donais:
  <a href={Router.meeting("school-committee-policy-subcommittee-2026-11-10")}>
    Policy Subcommittee Meeting Report</a
  >.
</h4>

<p>
  Dr. Story reported the policy subcommittee recently reviewed existing cell phone policies across
  elementary, middle, and high schools. She outlined the following: 1) Elementary schools: Cell
  phone use during the school day was not identified as a significant concern; 2) High school: The
  existing policy will remain in place, although some inconsistencies in implementation were noted.
  The policy may be revisited if needed; and 3) Middle schools: The Subcommittee recommended
  developing a consistent, districtwide middle school cell phone policy incorporating successful
  practices from each school.
</p>

<p>
  Dr. Marotta responded that middle school principals welcomed the opportunity to collaborate with
  district leadership to develop a unified policy for potential School Committee review in January.
</p>

<h4>
  Dr. Grannemann:
  <a href={Router.meeting("school-committee-2026-11-12")}>
    Superintendent Goals and Contract Subcommittee recommendations</a
  >, with School Committee votes to approve recommended superintendent goals and to authorize the
  Chair and Vice Chair to negotiate a one-year contract extension with the Superintendent.
</h4>

<p>
  A motion was made by Dr. Grannemann to approve and accept the superintendent goals for 2026-2029.
  Mrs. Basiliere seconded the motion.
</p>

<p>
  Dr. Grannemann presented the recommended superintendent&rsquo;s goals for 2026&ndash;2029,
  developed by the Subcommittee and aligned with previously approved district priorities.
</p>

<p>The six goals include:</p>

<ol>
  <li>
    High School Achievement: Improve academic outcomes across all student groups, meeting or
    exceeding MCAS performance in DESE-comparable districts.
  </li>
  <li>
    Academic Engagement: Strengthen instructional rigor, classroom culture, student participation,
    ownership of learning, and real-world learning opportunities, including CTE, Early College,
    internships, civics, and financial literacy.
  </li>
  <li>
    Social Belonging, Climate and Attendance: Strengthen school communities, student well-being, and
    attendance.
  </li>
  <li>
    K&ndash;12 Literacy Achievement: Build upon elementary literacy accomplishments and continue
    curriculum implementation across secondary grade levels.
  </li>
  <li>
    Financial Management and Long-Range Facilities Planning: Maintain financial stewardship,
    quarterly reporting, budget alignment with district priorities, financial controls, and JGW
    project planning.
  </li>
  <li>
    Professional Development: Identify barriers to learning, strengthen professional connections and
    belonging, and translate professional learning into systemic improvements.
  </li>
</ol>

<p>Vote: The mayor requested a roll call vote with the following results:</p>

{@render unanimous()}

<h4>Superintendent&rsquo;s Contract Extension.</h4>

<p>
  Dr. Grannemann recommended extending the superintendent&rsquo;s contract through June 2029 to
  align with the approved three-year goals and promote district stability. He referenced the
  superintendent&rsquo;s recent proficient evaluation and numerous accomplishments.
</p>

<p>
  A motion was made by Dr. Grannemann to authorize the chair and vice chair to negotiate a one-year
  extension of the superintendent&rsquo;s contract through June 2029, with the proposed contract
  returning to the Committee for approval in December. Mrs. Basiliere seconded the motion. The mayor
  requested a roll call vote with the following results:
</p>

{@render unanimous()}

<h3>School Committee and Community Announcements</h3>

<p>
  Ms. Rivera publicized a Tilton Information Session with a question-and-answer session beginning at
  5:00 p.m., followed by a tour of Tilton School. Superintendent Marotta clarified that
  transportation will be available for attendees wishing to tour Consentino School, with additional
  discussion afterward.
</p>

<p>
  Mayor Barrett reported that the Santa Parade was scheduled for Sunday at 1:00 p.m., with Committee
  members invited to participate and arrive prior to the start time.
</p>

<p>
  Ms. Guerrero announced the Christmas Stroll scheduled for December 4, featuring family activities
  and a Christmas tree lighting.
</p>

<p>
  Ms. Rivera highlighted Bullying Prevention information for families, students, and staff with a
  reminder of the district&rsquo;s bullying policies and encouraged anyone to report concerns to
  principals, trusted individuals, or through the available hotline.
</p>

<h3>New Business.</h3>

<h4>
  Superintendent&rsquo;s Recommendation for approval of Warrant Number EV020261120 totaling
  $5,195,981.15 as indicated in the agenda material.
</h4>

<p>
  A motion was made by Mr. Morrow to approve Warrant Number EV020261120 totaling $5,195,981.15 as
  indicated in the agenda material. Mrs. Ryan-Ciardiello seconded the motion. The mayor requested a
  roll call vote with the following results:
</p>

{@render unanimous()}

<h3>Items by Consensus.</h3>

<h4>
  Superintendent&rsquo;s Recommendation for approval of the Hybrid Regular Meeting Minutes of
  <a href={Router.meeting("school-committee-2026-10-22")}>October 22, 2026</a>, as indicated in the
  agenda material.
</h4>

<p>
  A motion was made by Mr. Morrow to approve the Hybrid Regular Meeting Minutes of October 22, 2026,
  as indicated in the agenda material. Mrs. Ryan-Ciardiello seconded the motion. The mayor requested
  a voice vote, and all responded in the affirmative.
</p>

<h4>
  Superintendent&rsquo;s Recommendation for approval of use of facilities as indicated in the agenda
  material.
</h4>

<p>
  A motion was made by Mr. Morrow to approve the use of facilities as indicated in the agenda
  material. Dr. Story seconded the motion. The mayor requested a voice vote, and all responded in
  the affirmative.
</p>

<h3>Adjournment.</h3>

<p>
  A motion was made by Mr. Morrow to adjourn (9:59 pm) the meeting. Mrs. Basiliere seconded the
  motion. The mayor requested a voice vote, and all responded in the affirmative.
</p>

<p>
  Documents referenced in meeting: HSC Portfolio 11.19.26.pdf; Final 11.19.26 JGW_SC
  Mtg_Educational_Plan_2026_11-19.pdf; MTC Memorandum regarding Tilton School with Exhibits.pdf;
  3.1.2 J.G. Whittier MS_Educational Program - Final Draft.pdf;
</p>

<hr />

<ul>
  <li>
    <a href={Router.excerpt(MEETING, ITEM)} target="_blank" rel="noopener">
      Hybrid Regular Meeting Minutes 11.19.26<span class="sr-only">
        , PDF, fourteen pages, opens in a new tab</span
      >
    </a>
  </li>
</ul>

<script lang="ts">
  import { agendaHref } from "$lib/projects"
  import { Router } from "$lib/router"

  /** This page's own directory name, which is the meeting's id. */
  const MEETING = "license-commission-2026-12-03"
  const RENEWALS = Router.meetingItem(MEETING, "2027-license-renewals")
</script>

<h2>1. Pledge of Allegiance</h2>

<h2>2. Approval of the Minutes</h2>

<ul>
  <li>
    <strong>2.1</strong> Approval of the minutes of the
    <a href={Router.meeting("license-commission-2026-11-05")}>November 5, 2026 meeting</a>
  </li>
  <li>
    <strong>2.2</strong> Approval of the minutes of the
    <a href={Router.meeting("license-commission-2026-11-30")}>November 30, 2026 meeting</a>
  </li>
</ul>

<h2>3. Continued Business</h2>

<ul>
  <li>
    <strong>3.1</strong>
    <a href={agendaHref(MEETING, "klin-thai-status-of-business")}>
      Klin Thai Haverhill &ndash; Status of Business
    </a>
  </li>
</ul>

<h2>4. Miscellaneous Applications/Requests</h2>

<ul>
  <li>
    <strong>4.1</strong>
    <a href={Router.meetingItem(MEETING, "willow-spring-vineyards-farmers-market")}>
      Willow Spring Vineyards &ndash; Winter Farmer&rsquo;s Market License
    </a>
  </li>
</ul>

<h2>5. One Day Applications</h2>

<h2>6. Entertainment Applications</h2>

<ul>
  <li>
    <strong>6.1</strong>
    <a href={`${RENEWALS}#entertainment`}>2027 Entertainment License Renewals</a>
  </li>
</ul>

<h2>7. Common Victualler Applications</h2>

<ul>
  <li>
    <strong>7.1</strong>
    <a href={`${RENEWALS}#common-victualler`}>2027 Common Victualler License Renewals</a>
  </li>
  <li>
    <strong>7.2</strong>
    <a href={Router.meetingItem(MEETING, "taco-bell-plaistow-road-manager")}>
      Taco Bell #29262 &ndash; Change of Manager
    </a>
  </li>
  <li>
    <strong>7.3</strong>
    <a href={Router.meetingItem(MEETING, "taco-bell-kfc-manager")}>
      Taco Bell/KFC &ndash; Change of Manager
    </a>
  </li>
  <li>
    <strong>7.4</strong>
    <a href={Router.meetingItem(MEETING, "target-manager")}>
      Target Store T-2325 &ndash; Change of Manager
    </a>
  </li>
  <li>
    <strong>7.5</strong>
    <a href={Router.meetingItem(MEETING, "mr-mikes-manager")}>
      Mr. Mike&rsquo;s Restaurant &amp; Lounge &ndash; Change of Manager, Common Victualler License
    </a>
  </li>
  <li>
    <strong>7.6</strong>
    <a href={Router.meetingItem(MEETING, "academy-lanes-sunday-hours")}>
      Academy Lanes &ndash; Change of Sunday Hours, Common Victualler License
    </a>
  </li>
</ul>

<h2>8. Outdoor Dining Applications</h2>

<ul>
  <li>
    <strong>8.1</strong>
    <a href={`${RENEWALS}#outdoor-dining`}>2027 Outdoor Dining Permit Renewals</a>
  </li>
</ul>

<h2>9. Alcohol/ABCC Applications</h2>

<ul>
  <li>
    <strong>9.1</strong>
    <a href={`${RENEWALS}#alcohol`}>2027 Liquor License Renewals</a>
  </li>
  <li>
    <strong>9.2</strong>
    <a href={Router.meetingItem(MEETING, "mr-mikes-manager")}>
      Mr. Mike&rsquo;s Restaurant &amp; Lounge &ndash; Change of Manager, Alcohol/ABCC License
    </a>
  </li>
  <li>
    <strong>9.3</strong>
    <a href={Router.meetingItem(MEETING, "academy-lanes-sunday-hours")}>
      Academy Lanes &ndash; Change of Sunday Hours, Alcohol/ABCC License
    </a>
  </li>
  <li>
    <strong>9.4</strong>
    <a href={Router.meetingItem(MEETING, "garibaldi-liguria-club-sunday-hours")}>
      The Garibaldi Liguria Club &ndash; Change of Sunday Hours
    </a>
  </li>
  <li>
    <strong>9.5</strong>
    <a href={Router.meetingItem(MEETING, "keons-105-bistro-alcohol-license")}>
      Keon&rsquo;s 105 Bistro &ndash; New All-Alcoholic Beverages License
    </a>
  </li>
</ul>

<h2>10. Motor Vehicle Applications</h2>

<ul>
  <li>
    <strong>10.1</strong>
    <a href={`${RENEWALS}#motor-vehicle`}>2027 Motor Vehicle License Renewals</a>
  </li>
</ul>

<h2>11. Carry In License Applications</h2>

<ul>
  <li>
    <strong>11.1</strong>
    <a href={`${RENEWALS}#carry-in`}>2027 Carry In License Renewals</a>
  </li>
</ul>

<h2>12. Item for Discussion</h2>

<h2>13. Show Cause Hearing</h2>

<ul>
  <li>
    <strong>13.1</strong>
    <a href={Router.meetingItem(MEETING, "amvets-overserving-october-10")}>
      AMVETS &ndash; Possible Overserving, October 10, 2026
    </a>
  </li>
  <li>
    <strong>13.2</strong>
    <a href={Router.meetingItem(MEETING, "crusttown-overserving")}>
      Crusttown &ndash; Possible Overserving and Sale to Persons under 21
    </a>
  </li>
</ul>

<h2>14. Communications</h2>

<h2>15. Other Business</h2>

<h2>16. Adjournment</h2>

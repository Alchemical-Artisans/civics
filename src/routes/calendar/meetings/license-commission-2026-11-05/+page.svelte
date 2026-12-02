<script lang="ts">
  import { agendaHref } from "$lib/projects"
  import { Router } from "$lib/router"

  /** This page's own directory name, which is the meeting's id. */
  const MEETING = "license-commission-2026-11-05"
</script>

<h2>1. Pledge of Allegiance</h2>

<h2>2. Approval of the Minutes</h2>

<ul>
  <li><strong>2.1</strong> Approval of the minutes of the October 1, 2026 meeting</li>
</ul>

<h2>3. Continued Business</h2>

<ul>
  <li>
    <strong>3.1</strong>
    <a href={agendaHref(MEETING, "klin-thai-status-of-business")}>
      Klin Thai Haverhill &ndash; Status of Business
    </a>
  </li>
  <li>
    <strong>3.2</strong>
    <a href={Router.meetingItem(MEETING, "union-supermarket-status-of-business")}>
      Union Supermarket &ndash; Status of Business
    </a>
  </li>
  <li>
    <strong>3.3</strong>
    <a href={Router.meetingItem(MEETING, "paul-francis-bridal-dissolved-corporation")}>
      Paul Francis Bridal &ndash; Operating with a Dissolved Corporation
    </a>
  </li>
</ul>

<h2>4. Miscellaneous Applications/Requests</h2>

<ul>
  <li>
    <strong>4.1</strong>
    <a href={Router.meetingItem(MEETING, "dissident-cider-farmers-market")}>
      The Dissident Cider Company &ndash; Winter Farmer&rsquo;s Market License
    </a>
  </li>
  <li>
    <strong>4.2</strong>
    <a href={Router.meetingItem(MEETING, "1634-meadery-farmers-market")}>
      1634 Meadery &ndash; Winter Farmer&rsquo;s Market License
    </a>
  </li>
  <li>
    <strong>4.3</strong>
    <a href={Router.meetingItem(MEETING, "blisspoint-meadery-farmers-market")}>
      Blisspoint Meadery &ndash; Winter Farmer&rsquo;s Market License
    </a>
  </li>
</ul>

<h2>5. One Day Applications</h2>

<ul>
  <li>
    <strong>5.1</strong>
    <a href={Router.meetingItem(MEETING, "waystone-awards-dinner")}>
      Waystone Health &amp; Human Services &ndash; One Day Liquor License, Awards Dinner
    </a>
  </li>
</ul>

<h2>6. Entertainment Applications</h2>

<ul>
  <li>
    <strong>6.1</strong>
    <a href={Router.meetingItem(MEETING, "josephs-downtown-entertainment")}>
      Joseph&rsquo;s Downtown &ndash; Amendments of Entertainment License
    </a>
  </li>
</ul>

<h2>7. Common Victualler Applications</h2>

<ul>
  <li>
    <strong>7.1</strong>
    <a href={Router.meetingItem(MEETING, "josephs-downtown-hours")}>
      Joseph&rsquo;s Downtown &ndash; Change of Hours, Common Victualler License
    </a>
  </li>
  <li>
    <strong>7.2</strong>
    <a href={Router.meetingItem(MEETING, "dar-rafikis-bakery-common-victualler")}>
      Dar Rafiki&rsquo;s Bakery &ndash; New Common Victualler License
    </a>
  </li>
  <li>
    <strong>7.3</strong>
    <a href={Router.meetingItem(MEETING, "target-manager")}>
      Target Store T-2325 &ndash; Change of Manager
    </a>
  </li>
  <li>
    <strong>7.4</strong>
    <a href={Router.meetingItem(MEETING, "la-nueva-lechonera-manager")}>
      La Nueva Lechonera &ndash; Change of Manager, Common Victualler License
    </a>
  </li>
</ul>

<h2>8. Outdoor Dining Applications</h2>

<h2>9. Alcohol/ABCC Applications</h2>

<ul>
  <li>
    <strong>9.1</strong>
    <a href={Router.meetingItem(MEETING, "josephs-downtown-hours")}>
      Joseph&rsquo;s Downtown &ndash; Change of Hours, Alcohol/ABCC License
    </a>
  </li>
  <li>
    <strong>9.2</strong>
    <a href={Router.meetingItem(MEETING, "la-nueva-lechonera-manager")}>
      La Nueva Lechonera &ndash; Change of Manager, Alcohol/ABCC License
    </a>
  </li>
  <li>
    <strong>9.3</strong>
    <a href={Router.meetingItem(MEETING, "fortune-market-hub-package-store")}>
      Fortune Market Hub &ndash; New Package Store Wine and Malt License
    </a>
  </li>
</ul>

<h2>10. Motor Vehicle Applications</h2>

<ul>
  <li>
    <strong>10.1</strong>
    <a href={Router.meetingItem(MEETING, "smith-heritage-collection-dealer")}>
      Smith Heritage Collection &ndash; New Motor Vehicle Dealer Class II License
    </a>
  </li>
</ul>

<h2>11. Carry In License Applications</h2>

<h2>12. Item for Discussion</h2>

<ul>
  <li>
    <strong>12.1</strong>
    <a href={Router.meetingItem(MEETING, "afro-infused-entertainment-violation")}>
      Afro-Infused Restaurant &amp; Lounge &ndash; Alleged Violation of Entertainment License
    </a>
  </li>
  <li>
    <strong>12.2</strong>
    <a href={Router.meetingItem(MEETING, "crusttown-noise-complaint")}>
      Crusttown &ndash; Noise Complaint
    </a>
  </li>
</ul>

<h2>13. Show Cause Hearing</h2>

<ul>
  <li>
    <strong>13.1</strong>
    <a href={Router.meetingItem(MEETING, "afro-infused-overserving")}>
      Afro-Infused Restaurant &amp; Lounge &ndash; Possible Overserving
    </a>
  </li>
  <li>
    <strong>13.2</strong>
    <a href={Router.meetingItem(MEETING, "crusttown-alcohol-advertising")}>
      Crusttown &ndash; Advertising Free and Discounted Alcoholic Drinks
    </a>
  </li>
  <li>
    <strong>13.3</strong>
    <a href={Router.meetingItem(MEETING, "amvets-renewal-meeting")}>
      AMVETS &ndash; Failure to Attend Renewal Meeting
    </a>
  </li>
  <li>
    <strong>13.4</strong>
    <a href={Router.meetingItem(MEETING, "amvets-overserving")}>
      AMVETS &ndash; Possible Overserving
    </a>
  </li>
  <li>
    <strong>13.5</strong>
    <a href={Router.meetingItem(MEETING, "the-nerve-overserving-august-15")}>
      The Nerve &ndash; Possible Overserving, August 15, 2026
    </a>
  </li>
  <li>
    <strong>13.6</strong>
    <a href={Router.meetingItem(MEETING, "the-nerve-overserving-september-10")}>
      The Nerve &ndash; Possible Overserving, September 10, 2026
    </a>
  </li>
</ul>

<h2>14. Communications</h2>

<h2>15. Other Business</h2>

<h2>16. Adjournment</h2>

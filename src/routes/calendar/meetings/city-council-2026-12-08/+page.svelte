<script lang="ts">
  import FileTenDays from "$lib/FileTenDays.svelte"
  import { Router } from "$lib/router"
  import { agendaHref } from "$lib/projects"

  /** This page's own directory name, which is the document's id. */
  const MEETING = "city-council-2026-12-08"
</script>

<h2>1. Opening Prayer</h2>

<h2>2. Pledge of Allegiance</h2>

<h2>3. Approval of minutes of prior meeting</h2>

<h2>4. Assignment of the minutes review for the next Meeting:</h2>

<h2>5. Communications from the Mayor:</h2>

<ul>
  <li>
    <strong>5.1</strong> Mayor Barrett submits the following ordinance related to Surveillance
    Technology Systems
    <ul>
      <li>
        <strong>5.1.1</strong>
        <a href={agendaHref(MEETING, "surveillance-technology-ordinance")}>
          Surveillance Technology Systems Ordinance
        </a>
        <FileTenDays />
      </li>
    </ul>
  </li>
</ul>

<h2>6. Communications from Councilors to introduce an individual(s) to address The Council:</h2>

<ul>
  <li>
    <strong>6.1</strong>
    <a href={Router.meetingItem(MEETING, "eagle-scout-ryan-dunn")}>
      Recognition of Ryan Dunn, Eagle Scout
    </a>
  </li>
</ul>

<h2>7. Public Participation- Requests under Council Rule 28:</h2>

<h2>8. Communications and Reports from City Officers and Employees:</h2>

<ul>
  <li>
    <strong>8.1</strong>
    <a href={Router.meetingItem(MEETING, "monthly-abatement-report")}>
      Monthly Abatement Report, November
    </a>
  </li>
</ul>

<h2>9. Utility Public Hearing(s) and Related Order(s):</h2>

<ul>
  <li>
    <strong>9.1</strong>
    <a href={Router.meetingItem(MEETING, "national-grid-pole-petition-oak-terrace")}>
      Joint Pole Location, Oak Terrace
    </a>
  </li>
  <li>
    <strong>9.2</strong>
    <a href={Router.meetingItem(MEETING, "national-grid-pole-petition-main-st")}>
      Joint Pole Location, Main St
    </a>
  </li>
</ul>

<h2>10. Public Hearings and Related Orders:</h2>

<h2>11. Appointments:</h2>

<ul>
  <li><strong>11.1 Confirming Appointments:</strong></li>
  <li><strong>11.2 Non-Confirming Appointments:</strong></li>
  <li><strong>11.3 Constables:</strong></li>
  <li><strong>11.4 Resignation:</strong></li>
</ul>

<h2>12. Petitions:</h2>

<!-- 12.6's nineteen sub-items are the standing list of renewal categories,
     and not one of them carries an applicant this sitting (12.6.19 is a bare
     number), so there is nothing behind any of them to give a page; the list
     stays here as printed. -->
<ul>
  <li>
    <strong>12.1 Applications Handicap Parking Sign:</strong> <em>with Police approval</em>
  </li>
  <li>
    <strong>12.2 Amusement/Event Application:</strong> <em>with Police approval</em>
  </li>
  <li><strong>12.3 Auctioneer License</strong>:</li>
  <li>
    <strong>12.4 Tag Days</strong>: <em>with Police approval</em>
    <ul>
      <li>
        <strong>12.4.1</strong>
        <a href={Router.meetingItem(MEETING, "tag-days")}>HHS Boys Basketball Booster</a>
      </li>
    </ul>
  </li>
  <li>
    <strong>12.5 One Day Liquor License &ndash;with Police &amp; License Commission approval</strong
    >
  </li>
  <li>
    <strong>12.6 ANNUAL LICENSE RENEWALS</strong>:
    <ul>
      <li>
        <strong>12.6.1 Hawker Peddlers License- Fixed location</strong> &ndash;
        <em>w/Police approval</em>
      </li>
      <li>
        <strong>12.6.2 Coin-Op License <em>Renewals</em></strong> &ndash;
        <em>with Police approval</em>
      </li>
      <li>
        <strong>12.6.3 Christmas Tree Vendor</strong> &ndash; <em>with Police approval</em>
      </li>
      <li><strong>12.6.4 Taxi Driver Licenses:</strong> <em>with Police approval</em></li>
      <li><strong>12.6.5 Taxi/Limousine License</strong> <em>with Police approval</em></li>
      <li>
        <strong>12.6.6 Junk Dealer /Collector License</strong> - <em>with Police approval</em>
      </li>
      <li><strong>12.6.7 Pool/Billiard</strong></li>
      <li><strong>12.6.8 Bowling</strong></li>
      <li><strong>12.6.9 Sunday Bowling</strong></li>
      <li>
        <strong>12.6.10 Buy &amp; Sell Secondhand Articles</strong> <em>with Police approval</em>
      </li>
      <li>
        <strong>12.6.11 Buy &amp; Sell Secondhand Clothing</strong> <em>with Police approval</em>
      </li>
      <li><strong>12.6.12 Pawnbroker license</strong> - <em>with police approval</em></li>
      <li><strong>12.6.13 Fortune Teller</strong> <em>with - Police approval</em></li>
      <li>
        <strong>12.6.14 Buy &amp; Sell Old Gold</strong> &ndash; <em>with Police approval</em>
      </li>
      <li><strong>12.6.15 Roller Skating Rink</strong></li>
      <li><strong>12.6.16 Sunday Skating</strong></li>
      <li><strong>12.6.17 Exterior Vending Machines/Redbox Automated Retail, LLC</strong></li>
      <li>
        <strong>12.6.18 Limousine/Livery License/Chair Cars</strong> <em>with Police approval</em>
      </li>
      <li><strong>12.6.19</strong></li>
    </ul>
  </li>
</ul>

<h2>13. Motions and Orders:</h2>

<ul>
  <li>
    <strong>13.1</strong>
    <a href={agendaHref(MEETING, "309-east-broadway-easement")}>
      Easement to National Grid, 309 East Broadway
    </a>
  </li>
</ul>

<h2>14. Ordinances (File 10 days):</h2>

<ul>
  <li>
    <strong>14.1</strong>
    <a href={Router.meetingItem(MEETING, "parking-ordinance-24-philip-st")}>
      24 Philip St &ndash; No Parking Ordinance
    </a>
  </li>
  <li>
    <strong>14.2</strong>
    <a href={Router.meetingItem(MEETING, "parking-ordinance-241-washington-st")}>
      241 Washington St &ndash; No Parking Ordinance
    </a>
  </li>
</ul>

<h2>15. Communications from Councilors:</h2>

<ul>
  <li>
    <strong>15.1</strong>
    <a href={Router.meetingItem(MEETING, "building-permit-and-water-connection-moratoriums")}>
      Moratoriums on Building Permits and Water Connections
    </a>
  </li>
  <li>
    <strong>15.2</strong>
    <a href={agendaHref(MEETING, "public-safety-committee-minutes")}>
      Public Safety Committee Minutes, November 12, 2026
    </a>
  </li>
  <li>
    <strong>15.3</strong>
    <a href={Router.meetingItem(MEETING, "wastewater-bypass-and-force-main-update")}>
      Wastewater Bypass and Force Main Update
    </a>
  </li>
</ul>

<h2>16. Unfinished Business of Preceding Meeting:</h2>

<h2>17. Resolutions and Proclamations:</h2>

<h2>18. Council Committee Reports and Announcements:</h2>

<h2>19. Documents Referred to Committee Study:</h2>

<ul>
  <li>
    <a href={Router.meetingItem(MEETING, "documents-referred-to-committee-study")}>
      Documents Referred to Committee Study
    </a>
  </li>
</ul>

<h2>20. Long Term Matters Study List:</h2>

<h2>21. Adjourn:</h2>

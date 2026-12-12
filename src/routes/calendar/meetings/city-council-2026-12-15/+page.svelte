<script lang="ts">
  import FileTenDays from "$lib/FileTenDays.svelte"
  import { Router } from "$lib/router"
  import { agendaHref } from "$lib/projects"

  /** This page's own directory name, which is the document's id. */
  const MEETING = "city-council-2026-12-15"
</script>

<h2>1. Opening Prayer</h2>

<h2>2. Pledge of Allegiance</h2>

<h2>3. Approval of minutes of prior meeting</h2>

<h2>4. Assignment of the minutes review for the next Meeting:</h2>

<h2>5. Communications from the Mayor:</h2>

<ul>
  <li>
    <strong>5.1</strong> Mayor Barrett submits an Order to authorize borrowing for Fire Department
    Bonds
    <ul>
      <li>
        <strong>5.1.1</strong>
        <a href={Router.meetingItem(MEETING, "fire-department-bonds")}>Fire Department Bonds</a>
        <FileTenDays />
      </li>
    </ul>
  </li>
  <li>
    <strong>5.2</strong> Mayor Barrett submits an Order for an intermunicipal agreement between the
    City of Haverhill and the City of Methuen
    <ul>
      <li>
        <strong>5.2.1</strong>
        <a href={Router.meetingItem(MEETING, "methuen-water-agreement")}>
          Intermunicipal Agreement, City of Methuen
        </a>
      </li>
    </ul>
  </li>
</ul>

<h2>6. Communications from Councilors to introduce an individual(s) to address The Council:</h2>

<ul>
  <li>
    <strong>6.1</strong>
    <a href={Router.meetingItem(MEETING, "community-action-grant")}>
      Cogswell Club Grant, Community Action
    </a>
  </li>
  <li>
    <strong>6.2</strong>
    <a href={Router.meetingItem(MEETING, "south-prospect-south-pleasant-safety")}>
      Public Safety, South Prospect St and South Pleasant St
    </a>
  </li>
  <li>
    <strong>6.3</strong>
    <a href={Router.meetingItem(MEETING, "girls-basketball-coach")}>
      Haverhill High School Girls' Basketball Coach
    </a>
  </li>
</ul>

<h2>7. Public Participation- Requests under Council Rule 28:</h2>

<h2>8. Communications and Reports from City Officers and Employees:</h2>

<h2>9. Utility Public Hearing(s) and Related Order(s):</h2>

<h2>10. Public Hearings and Related Orders:</h2>

<ul>
  <li>
    <strong>10.1</strong>
    <a href={agendaHref(MEETING, "battery-energy-storage-systems-moratorium")}>
      Temporary Moratorium on Battery Energy Storage Systems
    </a>
  </li>
  <li>
    <strong>10.2</strong>
    <a href={agendaHref(MEETING, "battery-energy-storage-systems-ordinance-hilldale-ave")}>
      Battery Energy Storage Systems Ordinance, Hilldale Ave Location
    </a>
  </li>
</ul>

<h2>11. Appointments:</h2>

<ul>
  <li>
    <strong>11.1</strong> Confirming Appointments:
    <ul>
      <li>
        <strong>11.1.1</strong>
        <a href={Router.meetingItem(MEETING, "confirming-appointments")}>
          Haverhill Cultural Commission Reappointments
        </a>
      </li>
    </ul>
  </li>
  <li><strong>11.2</strong> Non-Confirming Appointments:</li>
  <li>
    <strong>11.3</strong> Constables:
    <ul>
      <li>
        <strong>11.3.1</strong>
        <a href={Router.meetingItem(MEETING, "constables")}>Kevin Dorr, Reappointment</a>
      </li>
    </ul>
  </li>
  <li><strong>11.4</strong> Resignation:</li>
</ul>

<h2>12. Petitions:</h2>

<ul>
  <li>
    <strong>12.1</strong>
    <a href={agendaHref(MEETING, "marijuana-overlay-consolidation")}>
      Marijuana Overlay District Consolidation
    </a>
  </li>
  <li>
    <strong>12.2</strong>
    <a href={Router.meetingItem(MEETING, "403-amesbury-rd-special-permit")}>
      Special Permit, 403 Amesbury Rd
    </a>
  </li>
  <li>
    <strong>12.3</strong>
    <a href={Router.meetingItem(MEETING, "national-grid-pole-petition-mill-st")}>
      Joint Pole Location, Mill St
    </a>
  </li>
  <li>
    <strong>12.4</strong>
    <a href={Router.meetingItem(MEETING, "national-grid-knipe-rd")}>
      Joint Pole Location, Knipe Rd
    </a>
  </li>
  <li>
    <strong>12.5</strong>
    <a href={Router.meetingItem(MEETING, "national-grid-knipe-rd")}>
      Underground Facilities, Knipe Rd
    </a>
  </li>
  <li>
    <strong>12.6</strong>
    <a href={Router.meetingItem(MEETING, "national-grid-river-st")}>
      Underground Facilities, River St
    </a>
  </li>
  <li>
    <strong>12.7 Applications Handicap Parking Sign:</strong> <em>with Police approval</em>
  </li>
  <li>
    <strong>12.8 Amusement/Event Application:</strong> <em>with Police approval</em>
  </li>
  <li><strong>12.9 Auctioneer License</strong>:</li>
  <li><strong>12.10 Tag Days</strong>: <em>with Police approval</em></li>
  <li>
    <strong
      >12.11 One Day Liquor License &ndash;with Police &amp; License Commission approval</strong
    >
  </li>
  <li>
    <strong>12.12</strong>
    <a href={Router.meetingItem(MEETING, "annual-license-renewals")}>ANNUAL LICENSE RENEWALS</a>
  </li>
</ul>

<h2>13. Motions and Orders:</h2>

<ul>
  <li>
    <strong>13.1</strong>
    <a href={Router.meetingItem(MEETING, "pay-previous-years-bills")}>FY25 Bills</a>
  </li>
</ul>

<h2>14. Ordinances (File 10 days):</h2>

<h2>15. Communications from Councilors:</h2>

<ul>
  <li>
    <strong>15.1</strong>
    <a href={agendaHref(MEETING, "flock-cameras")}>Flock Cameras and License Plate Monitoring</a>
  </li>
</ul>

<h2>16. Unfinished Business of Preceding Meeting:</h2>

<ul>
  <li>
    <strong>16.1</strong>
    <a href={Router.meetingItem(MEETING, "all-night-parking-ordinance")}>
      All-Night Parking Ordinance
    </a>
  </li>
  <li>
    <strong>16.2</strong>
    <a href={agendaHref(MEETING, "new-drinking-water-source-loan-order")}>
      Loan Order, New Drinking Water Source
    </a>
  </li>
</ul>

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

<script lang="ts">
  import AddressMap from "$lib/AddressMap.svelte"
  import { Router } from "$lib/router"

  const MEETING = "city-council-2026-12-08"
  const ITEM = "309-east-broadway-easement"
</script>

<p>
  13.1. Order- Authorize Mayor on behalf of the City of Haverhill, to grant an easement to National
  Grid for the installation, operation, and maintenance of overhead and underground electrical
  infrastructure necessary to provide electric service to the radial collector well to be
  constructed at 309 East Broadway
</p>

<p>
  13.1.1. Grant of Easement - Authorize the Mayor on behalf of the City of Haverhill to grant an
  Easement to National Grid for the installation of overhead electrical distribution system at 309
  East Broadway
</p>

<p class="text-right"><strong><u>TWO- THIRDS MAJORITY VOTE IS REQUIRED</u></strong></p>

<AddressMap address="309 East Broadway, Haverhill, MA" lat={42.7768269} lon={-71.0271785} />

<hr />

<h2>Letter from Mayor Melinda E. Barrett, December 4, 2026</h2>

<p>
  <strong>To:</strong> City Council President Timothy J. Jordan and Members of the Haverhill City
  Council<br />
  <strong>From:</strong> Mayor Melinda E. Barrett<br />
  <strong>Re:</strong> Order to Authorize Grant of Easement to National Grid at 309 E. Broadway
</p>

<p>Dear Mr. President and Members of the City Council:</p>

<p>
  I respectfully submit the attached Order to authorize the grant of easement to National Grid at
  309 East Broadway.
</p>

<p>A two-thirds majority vote is required.</p>

<p>I recommend approval</p>

<p>Very truly yours,<br />Melinda E. Barrett<br />Mayor</p>

<h2>Memo from Robert E. Ward, DPW Director, December 3, 2026</h2>

<p>
  <strong>To:</strong> The Honorable Melinda E. Barrett, Mayor of Haverhill<br />
  <strong>From:</strong> Robert E. Ward, DPW Director<br />
  <strong>Subject:</strong> City Council Order &ndash; Easement at 309 East Broadway
</p>

<p>
  Attached for your review is a proposed City Council Order authorizing the Mayor to grant a
  permanent easement to Massachusetts Electric Company (National Grid) over a portion of City-owned
  property located at 309 East Broadway.
</p>

<p>
  The easement will allow the installation, operation, and maintenance of overhead and underground
  electrical infrastructure necessary to provide electric service to the radial collector well to be
  constructed.
</p>

<p>
  If approved, I recommend forwarding the attached Order to the City Council for consideration and
  authorization of the easement and related documents necessary to complete the transaction.
</p>

<p>Please let me know if you require any additional information or supporting documents.</p>

<p>Attachments:<br />Proposed City Council Order<br />Grant of Easement with Easement Plans</p>

<h2>Order</h2>

<p>Document<br />CITY OF HAVERHILL<br />In Municipal Council</p>

<p>ORDERED:</p>

<p>COMMONWEALTH OF MASSACHUSETTS</p>

<p>ESSEX, SS. CITY OF HAVERHILL</p>

<p><strong><u>HAVERHILL CITY COUNCIL</u></strong></p>

<p>
  At a regularly convened meeting of the City Council of the City of Haverhill, held on the ____day
  of ___________, 2026, it was voted as follows:
</p>

<p>
  That the City Council of the City of Haverhill, duly elected, qualified, and acting as such, on
  behalf of the City votes to authorize the Mayor to grant a permanent easement to the Massachusetts
  Electric Company over a portion of the land located at 309 East Broadway, as shown on the easement
  plan included with the Grant of Easement appended hereto, for purposes of installing, operating,
  and maintaining transmission lines and necessary appurtenances;
</p>

<p>
  And further to authorize the Mayor to execute any document necessary to effectuate the grant of
  the easement including, but not limited to the Grant of Easement, and to take any other action
  necessary or convenient to carry out this vote.
</p>

<hr />

<!-- The Grant of Easement is the deed itself, four pages of conveyancing
     behind the order, and is linked rather than transcribed; it recites the
     city's title as the Order of Taking of July 10, 2026, which is the
     taking voted on 2 June. -->

<ul>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/mayors-letter`)} target="_blank" rel="noopener">
      Letter from Mayor Melinda E. Barrett, December 4, 2026<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/dpw-memo`)} target="_blank" rel="noopener">
      Memo from Robert E. Ward, DPW Director, December 3, 2026<span class="sr-only">
        , PDF, one page, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/order`)} target="_blank" rel="noopener">
      Order<span class="sr-only">, PDF, two pages, opens in a new tab</span>
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/grant-of-easement`)} target="_blank" rel="noopener">
      Grant of Easement<span class="sr-only">, PDF, four pages, opens in a new tab</span>
    </a>
  </li>
  <li>
    <a href={Router.excerpt(MEETING, `${ITEM}/easement-plans`)} target="_blank" rel="noopener">
      Electric Distribution Construction Easement, sketches<span class="sr-only">
        , PDF, two pages, opens in a new tab</span
      >
    </a>
  </li>
  <li>
    <a href={Router.meetingItem("city-council-2026-06-02", "309-east-broadway-taking")}>
      Order of taking for 309 East Broadway, City Council, June 2, 2026
    </a>
  </li>
</ul>

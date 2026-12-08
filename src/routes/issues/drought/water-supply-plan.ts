import type { LonLat } from "$lib/map"

/**
 * The pipes between the Merrimack and Kenoza Lake, as the City of Haverhill
 * Engineering Division's map "Water Supply Plan" (dated 12/1/2026) draws
 * them: the proposed pipeline from the radial collector well and test well
 * site at 309 East Broadway to Millvale Reservoir, and the existing main from
 * the Millvale pump station to Kenoza.
 *
 * **Traced, not surveyed.** The city's map is a picture with no coordinates,
 * so it was fitted to the ground by the one stretch it shares with something
 * that has them: the proposed pipeline, which the city's own radial collector
 * well page says runs "along Millvale Road to the test well located near 309
 * East Broadway". Laid over OpenStreetMap's Millvale Road and East Broadway,
 * the dashed line on the city's map follows both to within a few pixels at
 * about 4.4 metres to a pixel, which is also what the map's own scale bar
 * gives (2,800 feet across 180 pixels). That fit then puts the existing main
 * on Millvale Road's own line north of the pump station, which the fit was
 * not made from and is what confirms it.
 *
 * So the proposed pipeline is OpenStreetMap's road line (ODbL), node for
 * node, with the city's stub at each end; the existing main is the road's
 * line as far as the city's map follows the road, and points read off the
 * city's map by pixel west of where it leaves it, good to perhaps fifty
 * metres. Each line's far end is snapped to the nearest vertex of the lake
 * it reaches in `water-bodies.json` (USGS), since a pipe that stops short of
 * the water it fills reads as wrong: about 95 metres at Kenoza, 8 at
 * Millvale.
 */

/** "RCW and Test Well Site" on the city's map, east of East Broadway at the river. */
export const WELL_SITE: LonLat = [-71.026343, 42.77663]

/** "Existing Millvale Pump Station", on the reservoir's south-west shore. */
export const PUMP_STATION: LonLat = [-71.032485, 42.786519]

/**
 * "Proposed Pipeline": west from the well site to East Broadway, north up it
 * to Millvale Road, and up Millvale Road to the corner by the pump station.
 */
export const PROPOSED: LonLat[] = [
  [-71.026343, 42.77663],
  [-71.02746, 42.776744],
  [-71.027427, 42.777247],
  [-71.027425, 42.77751],
  [-71.027435, 42.77771],
  [-71.027458, 42.777848],
  [-71.027521, 42.778086],
  [-71.027618, 42.778333],
  [-71.027645, 42.778401],
  [-71.027739, 42.77864],
  [-71.027835, 42.779013],
  [-71.027945, 42.779366],
  [-71.027987, 42.779453],
  [-71.028089, 42.779694],
  [-71.028115, 42.77995],
  [-71.028092, 42.780056],
  [-71.028057, 42.780165],
  [-71.028158, 42.780318],
  [-71.028175, 42.780349],
  [-71.028233, 42.780462],
  [-71.028358, 42.78068],
  [-71.028639, 42.781162],
  [-71.02879, 42.781426],
  [-71.028876, 42.78154],
  [-71.028968, 42.781642],
  [-71.029067, 42.781735],
  [-71.029179, 42.781824],
  [-71.029328, 42.781938],
  [-71.029543, 42.782079],
  [-71.029812, 42.782277],
  [-71.030104, 42.782519],
  [-71.030226, 42.782626],
  [-71.030369, 42.782752],
  [-71.030488, 42.782857],
  [-71.030702, 42.783019],
  [-71.031395, 42.783542],
  [-71.031514, 42.783631],
  [-71.031949, 42.783957],
  [-71.031968, 42.78397],
  [-71.032476, 42.784329],
  [-71.032556, 42.784385],
  [-71.032775, 42.784539],
  [-71.032876, 42.784625],
  [-71.032908, 42.784675],
  [-71.032929, 42.784749],
  [-71.032934, 42.784825],
  [-71.032928, 42.784907],
  [-71.032924, 42.785017],
  [-71.032939, 42.785124],
  [-71.032944, 42.785161],
  [-71.03297, 42.785281],
  [-71.033045, 42.785431],
  [-71.033088, 42.785523],
  [-71.033221, 42.785867],
  [-71.033264, 42.785992],
  [-71.033289, 42.786066],
  [-71.033362, 42.786297],
  [-71.033387, 42.786364],
]

/** The proposed pipeline's last stretch, east from the corner into Millvale Reservoir. */
export const INTO_MILLVALE: LonLat[] = [
  [-71.033387, 42.786364],
  [-71.03176, 42.78622],
]

/**
 * The existing main: from the pump station to Millvale Road, north up the
 * road, then west-north-west across country to Kenoza Lake's east shore.
 */
export const EXISTING: LonLat[] = [
  [-71.032485, 42.786519],
  [-71.033387, 42.786364],
  [-71.033482, 42.786623],
  [-71.033542, 42.786764],
  [-71.033587, 42.786869],
  [-71.03365, 42.78714],
  [-71.033719, 42.787303],
  [-71.03378, 42.787561],
  [-71.033843, 42.787747],
  [-71.033951, 42.787945],
  [-71.034034, 42.788093],
  [-71.034224, 42.788393],
  [-71.034346, 42.788574],
  [-71.036562, 42.789068],
  [-71.037106, 42.789377],
  [-71.03765, 42.789764],
  [-71.038193, 42.790285],
  [-71.038737, 42.79071],
  [-71.03928, 42.791116],
  [-71.039824, 42.791579],
  [-71.040368, 42.791715],
  [-71.041455, 42.791715],
  [-71.042542, 42.791637],
  [-71.043629, 42.791715],
  [-71.044173, 42.791869],
  [-71.044716, 42.792101],
  [-71.04616, 42.79259],
]

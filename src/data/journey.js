/**
 * Copy for the scroll-driven 3D walkthrough. One entry per camera keyframe
 * after the hero (ids must match src/three/cameraKeyframes.js).
 * `align` places the text panel left or right so it never covers the focal point.
 */
export const journeyScenes = [
  {
    id: 'approach',
    index: '01',
    kicker: 'Exterior approach',
    title: 'Arrival, composed',
    body: 'Architecture begins long before the front door. A stone wall guides the path and frames the first view of the house.',
    align: 'left',
  },
  {
    id: 'entrance',
    index: '02',
    kicker: 'Entrance',
    title: 'A threshold of light',
    body: 'A tall pivot door and a deep canopy slow the moment of entry, moving you from bright sun into calm shade.',
    align: 'right',
  },
  {
    id: 'living',
    index: '03',
    kicker: 'Living area',
    title: 'Open to the landscape',
    body: 'Living, dining and garden flow as one space, with full-height glazing that brings the pool and trees indoors.',
    align: 'left',
  },
  {
    id: 'details',
    index: '04',
    kicker: 'Interior details',
    title: 'Where craft lives',
    body: 'Timber joinery, brass shelving and considered objects: interior detailing is designed together with the architecture.',
    align: 'right',
  },
  {
    id: 'overview',
    index: '05',
    kicker: 'Architectural overview',
    title: 'The whole, in balance',
    body: 'Floating planes, a cantilevered upper volume and a quiet palette of materials, composed as one clear idea.',
    align: 'left',
  },
]

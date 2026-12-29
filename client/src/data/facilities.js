import operationTheatre from '../assets/facilities/operation-theatre.webp'
import pharmacyArea from '../assets/facilities/pharmacy-area.webp'
import patientWaitingArea from '../assets/facilities/patient-waiting-area.webp'
import opdChamber from '../assets/facilities/opd-chamber.webp'
import registrationCounters from '../assets/facilities/registration-counters.webp'
import pathologyLab from '../assets/facilities/pathology-lab.webp'
import dialysisUnit from '../assets/facilities/dialysis-unit.webp'
import iccuArea from '../assets/facilities/iccu-area.webp'
import singleRoom from '../assets/facilities/single-room.webp'
import twinBeddedWard from '../assets/facilities/twin-bedded-ward.webp'

// TODO: replace with higher-resolution facility photos if available
export const FACILITIES = [
  {
    id: 'operation-theatre',
    titleKey: 'facilities.items.operationTheatre.title',
    image: operationTheatre,
    altKey: 'facilities.items.operationTheatre.alt',
  },
  {
    id: 'pharmacy-area',
    titleKey: 'facilities.items.pharmacyArea.title',
    image: pharmacyArea,
    altKey: 'facilities.items.pharmacyArea.alt',
  },
  {
    id: 'patient-waiting-area',
    titleKey: 'facilities.items.patientWaitingArea.title',
    image: patientWaitingArea,
    altKey: 'facilities.items.patientWaitingArea.alt',
  },
  {
    id: 'opd-chamber',
    titleKey: 'facilities.items.opdChamber.title',
    image: opdChamber,
    altKey: 'facilities.items.opdChamber.alt',
  },
  {
    id: 'registration-counters',
    titleKey: 'facilities.items.registrationCounters.title',
    image: registrationCounters,
    altKey: 'facilities.items.registrationCounters.alt',
  },
  {
    id: 'pathology-lab',
    titleKey: 'facilities.items.pathologyLab.title',
    image: pathologyLab,
    altKey: 'facilities.items.pathologyLab.alt',
  },
  {
    id: 'dialysis-unit',
    titleKey: 'facilities.items.dialysisUnit.title',
    image: dialysisUnit,
    altKey: 'facilities.items.dialysisUnit.alt',
  },
  {
    id: 'iccu-area',
    titleKey: 'facilities.items.iccuArea.title',
    image: iccuArea,
    altKey: 'facilities.items.iccuArea.alt',
  },
  {
    id: 'single-room',
    titleKey: 'facilities.items.singleRoom.title',
    image: singleRoom,
    altKey: 'facilities.items.singleRoom.alt',
  },
  {
    id: 'twin-bedded-ward',
    titleKey: 'facilities.items.twinBeddedWard.title',
    image: twinBeddedWard,
    altKey: 'facilities.items.twinBeddedWard.alt',
  },
]

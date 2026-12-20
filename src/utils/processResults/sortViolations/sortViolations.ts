import Sort from 'constants/sortOptions'
import Violation from 'models/Violation/Violation'

export default (
  sortAscending: boolean,
  sortType: Sort,
  violations: Violation[],
): Violation[] =>
  violations.sort((a: Violation, b: Violation) => {
    const aDateTimeAsString = a.formattedTime ? a.formattedTime : a.issueDate

    const bDateTimeAsString = b.formattedTime ? b.formattedTime : b.issueDate

    const aDateTime = new Date(aDateTimeAsString).getTime()
    const bDateTime = new Date(bDateTimeAsString).getTime()

    if (sortType === Sort.DATE) {
      if (!aDateTime) {
        return 1
      }
      if (!bDateTime) {
        return -1
      }
      return sortAscending ? aDateTime - bDateTime : bDateTime - aDateTime
    }

    if (sortType === Sort.LOCATION) {
      let aLocation: string
      let bLocation: string

      // Temporary fix for discrepancy between Bronx/The Bronx
      if (a.violationCounty === 'The Bronx') {
        aLocation = `Bronx ${a.location ? '' : `(${a.location})`}`
      } else {
        aLocation = `${a.violationCounty} ${a.location ? '' : `(${a.location})`}`
      }

      // Temporary fix for discrepancy between Bronx/The Bronx
      if (b.violationCounty === 'The Bronx') {
        bLocation = `Bronx ${b.location ? '' : `(${b.location})`}`
      } else {
        bLocation = `${b.violationCounty} ${b.location ? '' : `(${b.location})`}`
      }

      if (sortAscending) {
        return aLocation === bLocation
          ? aDateTime - bDateTime
          : aLocation < bLocation
            ? -1
            : 1
      } else {
        return aLocation === bLocation
          ? bDateTime - aDateTime
          : aLocation < bLocation
            ? 1
            : -1
      }
    }

    if (sortType === Sort.FINED) {
      const aFine: number | null = a.getTotalFined()
      const bFine: number | null = b.getTotalFined()

      if (aFine === null) {
        return 1
      }
      if (bFine === null) {
        return -1
      }

      if (sortAscending) {
        return aFine === bFine ? aDateTime - bDateTime : aFine < bFine ? -1 : 1
      } else {
        return aFine === bFine ? bDateTime - aDateTime : aFine < bFine ? 1 : -1
      }
    }

    // humanizedDescription
    const aHumanizedDescription =
      a.humanizedDescription ?? 'No Description Available'
    const bHumanizedDescription =
      b.humanizedDescription ?? 'No Description Available'

    return sortAscending
      ? aHumanizedDescription === bHumanizedDescription
        ? aDateTime - bDateTime
        : aHumanizedDescription < bHumanizedDescription
          ? -1
          : 1
      : aHumanizedDescription === bHumanizedDescription
        ? bDateTime - aDateTime
        : aHumanizedDescription < bHumanizedDescription
          ? 1
          : -1
  })

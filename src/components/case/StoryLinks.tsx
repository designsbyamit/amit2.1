import NextUp from './NextUp'
import { nextCase } from '../../data/sequence'

/** At the end of a case study: the next project, so people keep exploring. */
export function NextCase({ id }: { id: string }) {
  return <NextUp link={nextCase(id)} />
}

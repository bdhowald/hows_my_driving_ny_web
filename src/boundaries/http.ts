import { decamelizeKeys } from 'humps'

import {
  HOWS_MY_DRIVING_NY_NEW_LOOKUP_ENDPOINT,
  HOWS_MY_DRIVING_NY_PREVIOUS_LOOKUP_ENDPOINT,
} from 'constants/endpoints'
import HttpMethod from 'constants/httpMethods'
import request from 'utils/httpRequest'
import { VehicleQueryRequest } from 'types/requests'
import { VehicleQueryResponse } from 'types/responses'

const API_BASE = import.meta.env.VITE_API_BASE_URL || ''

export const getPreviousLookup = (
  previousLookupIdentifier: string,
): Promise<VehicleQueryResponse> => {
  return request({
    method: HttpMethod.Get,
    url: `${API_BASE}${HOWS_MY_DRIVING_NY_PREVIOUS_LOOKUP_ENDPOINT}${previousLookupIdentifier}`,
  }) as Promise<VehicleQueryResponse>
}

export const performNewLookup = (
  payload: VehicleQueryRequest,
): Promise<VehicleQueryResponse> => {
  const queryString = new URLSearchParams(
    decamelizeKeys(payload) as { [key: string]: string },
  ).toString()
  return request({
    method: HttpMethod.Get,
    url: `${API_BASE}${HOWS_MY_DRIVING_NY_NEW_LOOKUP_ENDPOINT}?${queryString}`,
  }) as Promise<VehicleQueryResponse>
}

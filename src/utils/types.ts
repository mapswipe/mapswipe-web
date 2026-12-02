export interface ImageTask {
  taskId: string
  fileName: string
  url: string
  width: number
  height: number
  bbox: [number, number, number, number]
}

export interface TutorialImageTask {
  taskId: string
  fileName: string
  url: string
  width: number
  height: number
  bbox: [number, number, number, number]
  referenceAnswer: number
}

export interface TileTask {
  groupId: string
  projectId: string
  taskX: number
  taskY: number
  taskZ: number
  taskId: string
  taskId_real: string
  url: string
  urlB?: string
}

export interface TutorialTileTask extends TileTask {
  screen: number
  referenceAnswer: number
  taskPartitionIndex?: number
}

interface SubOption {
  value: number
  description: string
}

export interface CustomOption {
  value: number
  title: string
  description: string
  iconColor: string
  subOptions?: SubOption[]

  // NOTE: following are injected
  shortKey: number
  mdiIcon: string
}

export interface DefaultOption {
  color: string
  label: string
  value: number
}

export interface TileServer {
  apiKey: string
  credits: string
  name: string
  url: string
  minZoom?: number
  maxZoom?: number
  imagerySet?: string
  wmtsLayerName?: string
}

export interface VectorTileServer {
  circleColor: string
  circleOpacity: number
  circleRadius: number
  fillColor: string
  fillOpacity: number
  lineColor: string
  lineDasharray: [number, number]
  lineOpacity: number
  lineWidth: number
  tileServer: {
    credits: string
    maxZoom: number
    minZoom: number
    name: string
    url: string
    sourceLayer: string
  }
}

export interface RasterTileServerOverlay {
  opacity: number
  tileServer: TileServer
}

export type OverlayTileServer =
  | {
      type: 'vector'
      vector: VectorTileServer
    }
  | {
      type: 'raster'
      raster: RasterTileServerOverlay
    }

export interface Project {
  projectId: string
  zoomLevel: number
  tileServer: TileServer
  tileServerB?: TileServer
  overlayTileServer?: OverlayTileServer
  lookFor: string
  projectInstruction: string
  projectTopic: string
  manualUrl?: string
  projectType: string
}

interface Screen {
  title: string
  icon: string
  description: string
}

export interface Tutorial extends Project {
  projectId: string
  name: string
  exampleImage1?: string
  exampleImage2?: string
  screens: {
    hint: Screen
    instructions: Screen
    success: Screen
  }[]
}

export interface TaskGroup {
  groupId: string
  xMin: number
  xMax: number
  yMin: number
  yMax: number
}

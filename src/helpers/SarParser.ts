import AbstractParser from './AbstractParser';

import type Cursor from './Cursor';
import type { Layer } from '@/types/Layer';
import type { Position } from '@/types/Position';
import type { Registry } from '@/types/Registry';
import type { SymbolArtData } from '@/types/SymbolArtData';

type ParsedProps = {
  visibility: boolean;
  id: number;
  colorA: number;
  colorR: number;
  colorG: number;
  colorB: number;
  colorX: number;
  colorY: number;
  colorZ: number;
};

type ParsedLayer = {
  points: Position;
  props: ParsedProps;
};

/**
 * Sar Parser
 *
 * TypeScript version by Logue.
 * Original version written by HybridEidolon's saredit
 * @see https://github.com/HybridEidolon/saredit
 */
export default class SarParser extends AbstractParser {
  private readonly pointSchema = {
    x: 'u8',
    y: 'u8'
  };

  private readonly layerSchema = {
    points: {
      topLeft: this.pointSchema,
      bottomLeft: this.pointSchema,
      topRight: this.pointSchema,
      bottomRight: this.pointSchema
    },
    props: (cursor: Cursor, registry: Registry) => {
      const value1 = this.parseAttribute({
        cursor,
        schema: 'u32le',
        registry
      }) as number;
      const value2 = this.parseAttribute({
        cursor,
        schema: 'u32le',
        registry
      }) as number;

      const visibility = value1 >> 31 === 0;
      const id = (value1 >> 21) & 1023;
      const colorA = (value1 >> 18) & 7;
      const colorR = value1 & 63;
      const colorG = (value1 >> 6) & 63;
      const colorB = (value1 >> 12) & 63;

      const colorX = value2 & 63;
      const colorY = (value2 >> 6) & 63;
      const colorZ = (value2 >> 12) & 63;

      return {
        visibility,
        id,
        colorA,
        colorR,
        colorG,
        colorB,
        colorX,
        colorY,
        colorZ
      };
    }
  };

  /** Sar file Schema. */
  parseSar(cursor: Cursor, registry: Registry): SymbolArtData {
    const authorId = this.parseAttribute({
      cursor,
      schema: 'u32le',
      registry
    }) as number;
    const layerCount = this.parseAttribute({
      cursor,
      schema: 'u8',
      registry
    }) as number;
    const sizeHeight = this.parseAttribute({
      cursor,
      schema: 'u8',
      registry
    }) as number;
    const sizeWidth = this.parseAttribute({
      cursor,
      schema: 'u8',
      registry
    }) as number;
    const soundEffect = this.parseAttribute({
      cursor,
      schema: 'u8',
      registry
    }) as number;
    const layers: Layer[] = [];

    for (let index = 0; index < layerCount; index++) {
      const layer = this.parseAttribute({
        cursor,
        schema: this.layerSchema,
        registry
      }) as unknown as ParsedLayer;
      layers.push({
        symbol: layer.props.id,
        isVisible: layer.props.visibility,
        position: layer.points,
        r: layer.props.colorR,
        g: layer.props.colorG,
        b: layer.props.colorB,
        a: layer.props.colorA,
        x: layer.props.colorX,
        y: layer.props.colorY,
        z: layer.props.colorZ
      });
    }

    const name: number[] = [];
    // Read rest of buffer into Symbol Art name
    const startPos = cursor.getPosition();
    for (let index = 0; index < (cursor.getDataView().byteLength - startPos) / 2; index++) {
      try {
        const c = this.parseAttribute({
          cursor,
          schema: 'u16le',
          registry
        }) as number;
        name.push(c);
      } catch (error) {
        console.warn('[SymbolArt.SarParser] Unable parse charactor.', error);
        break;
      }
    }

    const dataView = new DataView(Uint16Array.from(name).buffer);

    return {
      authorId,
      name: this.decoder.decode(dataView),
      sound: soundEffect,
      size: {
        height: sizeHeight,
        width: sizeWidth
      },
      layers
    };
  }
}

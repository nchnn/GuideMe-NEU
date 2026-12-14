import React, { useMemo } from 'react';
import { G } from 'react-native-svg';
import RoomCell from './RoomCell';

export default function RoomStrip({
  count,
  stripWidth,
  stripHeight,
  labelPrefix = 'M',
  startNumber = 101,
  sub,
  facing = 'bottom',
  direction = 'horizontal',
  gap = 4,
  x = 0,
  y = 0,
  selectedId,
  originId,
  destId,
  onRoomPress,
}) {
  if (count <= 0) return null;

  const isHoriz = direction === 'horizontal';
  const totalGap = (count - 1) * gap;
  const axisSpace = (isHoriz ? stripWidth : stripHeight) - totalGap;
  const cellAxis = Math.max(0, axisSpace / count);
  const cellCross = isHoriz ? stripHeight : stripWidth;
  const cellW = isHoriz ? cellAxis : cellCross;
  const cellH = isHoriz ? cellCross : cellAxis;

  const rooms = useMemo(() =>
    Array.from({ length: count }, (_, i) => {
      const num = startNumber + i;
      return {
        id: `${labelPrefix.toLowerCase()}${num}`,
        label: `${labelPrefix}${num}`,
      };
    }),
    [count, labelPrefix, startNumber],
  );

  return (
    <G x={x} y={y}>
      {rooms.map((room, i) => {
        const cellX = isHoriz ? i * (cellAxis + gap) : 0;
        const cellY = isHoriz ? 0 : i * (cellAxis + gap);

        const variant =
          room.id === originId
            ? 'origin'
            : room.id === destId
              ? 'destination'
              : 'default';

        return (
          <RoomCell
            key={room.id}
            x={cellX}
            y={cellY}
            width={cellW}
            height={cellH}
            label={room.label}
            sub={sub}
            facing={facing}
            variant={variant}
            active={room.id === selectedId}
            onPress={onRoomPress ? () => onRoomPress(room.id) : undefined}
          />
        );
      })}
    </G>
  );
}

import React, { useMemo } from 'react';
import IndiaExport from '@react-map/india';
import { footprint } from '../data/impact';

// @react-map/india ships CJS whose default is itself wrapped in a `default`
// key depending on how it is resolved. Unwrap so it works either way.
const India = IndiaExport?.default ?? IndiaExport;

/* Project footprint map — Section 9.3.
   Only the states where SustainEco has delivered assignments are highlighted:
   Uttar Pradesh, Uttarakhand, Maharashtra, Delhi and West Bengal. */
const IndiaMap = ({ className = '' }) => {
  const cityColors = useMemo(
    () => Object.fromEntries(footprint.states.map((s) => [s, '#1B8A5A'])),
    [],
  );

  return (
    // `size` is a width, not an object — the package applies it as style.width.
    <div className={`flex w-full justify-center overflow-hidden [&_svg]:h-auto [&_svg]:max-w-full ${className}`}>
      <India
        type="select-multiple"
        cityColors={cityColors}
        mapColor="#EAF5EF"
        hoverColor="#C9E4D6"
        strokeColor="#9CC3AF"
        strokeWidth={0.5}
        hints
        size="100%"
        disableClick
      />
    </div>
  );
};

export default IndiaMap;

import type { IconsType } from '@/schemas/Icons';
import React from 'react';

interface IconProps extends React.SVGAttributes<HTMLOrSVGElement> {
  name: IconsType;
  width: number;
  height: number;
  color?: string;
}
const replaceColor = (svgString: string, newColor: string) => {
  const regex = /fill="([^"]*)"/g;
  const replacement = `fill="var(${newColor})"`;

  return svgString.replace(regex, replacement);
};

export function Icon(props: IconProps) {
  const svgRef = React.useRef<SVGSVGElement>(null);
  React.useEffect(() => {
    const loadSvgElement = async () => {
      try {
        const svgModule = await import(`@/assets/svgs/${props.name}.svg`);
        const svg = svgModule.default;

        if (svgRef.current) {
          svgRef.current.innerHTML = replaceColor(svg, props.color || '');
        }
      } catch (e) {
        console.error('<strong>On loading the SVG</strong>', e);
      }
    };

    loadSvgElement();
  }, [props.name, props.color]);

  return <svg width={props.width} height={props.height} ref={svgRef} {...props} />;
}

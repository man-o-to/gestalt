declare function BarLabel({ icon, size, text, layout, ...props }: {
    icon?: 'ribbon';
    size?: 16 | 24;
    text?: string;
    layout?: 'vertical' | 'horizontal';
    x: number;
    y: number;
    value: string;
    width: number;
    height: number;
}): import("react/jsx-runtime").JSX.Element;
declare namespace BarLabel {
    var displayName: string;
}
export default BarLabel;

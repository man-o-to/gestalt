import { ComponentProps } from 'react';
import ReactDatePicker from 'react-datepicker';
import { Props } from '../DatePicker';
type InternalProps = Props & {
    inline?: ComponentProps<typeof ReactDatePicker>['inline'];
    inputOnly?: boolean;
    onFocus?: () => void;
    onSelect?: () => void;
};
declare const InternalDatePickerWithForwardRef: import("react").ForwardRefExoticComponent<Omit<InternalProps, "ref"> & import("react").RefAttributes<HTMLInputElement>>;
export default InternalDatePickerWithForwardRef;

interface buttonProp {
    btnText: string;
    btnClass: string;
}

function Button(props: buttonProp){
    const {btnText,btnClass} = props;
    return(
        // <button className={`w-full py-3 px-6 rounded-lg font-semibold text-base mt-12 text-center ${props.btnStyle}`}> {props.btnText}</button>

        <button className={`${btnClass} w-full py-3 px-6 rounded-lg font-semibold text-base mt-12 text-center `}>{btnText}</button>
    )
}

export default Button;
interface buttonProp {
    btnText: string;
    btnClass: string;
}

function Button(props: buttonProp){
    return(
        // <button className={`w-full py-3 px-6 rounded-lg font-semibold text-base mt-12 text-center ${props.btnStyle}`}> {props.btnText}</button>

        <button className={`${props.btnClass} w-full py-3 px-6 rounded-lg font-semibold text-base mt-12 text-center `}>{props.btnText}</button>
    )
}

export default Button;
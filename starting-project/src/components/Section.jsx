export default function Section({children, ...props}) {
                //console.log(props);
    return (<section {...props}>
                <h2> {props.title} </h2>
                {children}
            </section>
        );
}
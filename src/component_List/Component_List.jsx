function List({ props }) {
    const { type, amount, currency } = props;

    return (
        <div className="grid grid-cols-3 gap-6 justify-center p-2.5 m-auto w-125 text-center bg-pink-200 border-3 border-amber-50 ">
            <p>{type}</p>
            <p>{amount}</p>
            <p>{currency}</p>
        </div>
    );
}

export default List;
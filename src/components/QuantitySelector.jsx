function QuantitySelector({
    quantity,
    maxQuantity,
    onIncrease,
    onDecrease,
    label = "Cantidad"
}) {

    return (
        <div
            className="quantity-selector"
            role="group"
            aria-label={label}
        >

            {/* Disminuir cantidad */}

            <button
                type="button"
                className="quantity-button"
                onClick={onDecrease}
                disabled={quantity <= 0}
                aria-label="Disminuir cantidad"
            >
                −
            </button>

            {/* Cantidad actual */}

            <span
                className="quantity-value"
                aria-live="polite"
                aria-atomic="true"
            >
                {quantity}
            </span>

            {/* Aumentar cantidad */}

            <button
                type="button"
                className="quantity-button"
                onClick={onIncrease}
                disabled={!onIncrease || quantity >= maxQuantity}
                aria-label="Aumentar cantidad"
            >
                +
            </button>

        </div>
    );
}

export default QuantitySelector;
function BookCover({ book }) {

    const coverUrl =
        `${import.meta.env.BASE_URL}covers/${book.code}.webp`;

    return (
        <img
            src={coverUrl}
            alt=""
            className="book-cover"
            loading="lazy"
            width={322}
            height={483}
        />
    );
}

export default BookCover;
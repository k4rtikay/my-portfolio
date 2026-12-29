import Link from "next/link";

export default function MyFirstBlogPost() {
    return (
        <p>
            I wanted{" "}
            <Link href="/#about" className="text-primary-text underline underline-offset-4">
                the clouds on this site
            </Link>{" "}
            to part when you dragged a finger through them.
            Getting that little interaction to feel right took a lot of experimenting, and
            those are the details I tend to forget once I ship something. I’m starting this
            blog to write down what I tried, what broke, and what finally worked. I hope
            the next person building something similar finds a useful starting point here.
        </p>
    );
}

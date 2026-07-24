export function Footer() {
  return (
    <footer className="flex flex-col gap-18 md:gap-22 bg-navy-azul px-4 md:px-16 py-10 md:py-20 text-white">

      <div className="flex flex-col md:flex-row gap-6 md:gap-0 md:justify-between">
        <article className="space-y-6">
          <p className="text-lg font-bold text-white uppercase">
            The nordic loft
          </p>

          <p className="max-w-sm text-md text-white/70">
            Premium Scandinavian living and fully furnished modern appartments
            at Karen Rd.
          </p>
        </article>

        <article className="flex flex-col gap-4 md:gap-0 md:flex-row  md:w-1/5 md:justify-between">
          <div>
            <p className="text-base font-bold tracking-wide text-white uppercase">
              Links
            </p>

            <ul className="mt-2 flex list-none flex-col gap-1 text-sm">
              <li>
                <a
                  href="#"
                  className="inline-block w-full py-2 text-white/70 hover:translate-x-4 hover:text-white"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-block w-full py-2 text-white/70 hover:translate-x-4 hover:text-white"
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="inline-block w-full py-2 text-white/70 hover:translate-x-4 hover:text-white"
                >
                  Listings
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-base font-bold tracking-wide text-white uppercase">
              Amenities
            </p>

            <ul className="mt-2 flex list-none flex-col text-sm">
              <li className="inline-flex py-2 text-white/70">The gym</li>
              <li className="inline-flex py-2 text-white/70">Restaurant</li>
              <li className="inline-flex py-2 text-white/70">Laundry</li>
            </ul>
          </div>
        </article>
      </div>

      <div className="border-t border-white/40 pt-4">
        <small className="text-sm text-white/50 uppercase">
          &copy;{new Date().getFullYear()} &nbsp; THE NORDIC LOFT APARTMENTS.
          &nbsp;ALL RIGHTS RESERVED.
        </small>
      </div>

    </footer>
  )
}


import { ScrollReveal } from "@/components/scroll-reveal"

export function LocationSection() {
  return (
    <section
      id="location"
      className="bg-porcelain px-4 pt-4 pb-16 md:px-16 dark:bg-navy-azul"
    >
      <ScrollReveal delay={170}>
        <p className="mb-6 font-inter text-sm font-medium tracking-wider text-iron uppercase dark:text-white">
          Location
        </p>

        <h3 className="mb-4 text-xl font-bold text-charcoal dark:text-white">
          Find Us in Karen
        </h3>

        <div className="overflow-hidden rounded-lg shadow-md">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7641481486276!2d36.71641417409828!3d-1.3171232356587752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1bdf0e6dfadf%3A0x86dc31d2ef959241!2sThe%20Nordic%20Loft!5e0!3m2!1sen!2ske!4v1785864623507!5m2!1sen!2ske"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </ScrollReveal>
    </section>
  )
}

/*

    <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7641481486276!2d36.71641417409828!3d-1.3171232356587752!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1bdf0e6dfadf%3A0x86dc31d2ef959241!2sThe%20Nordic%20Loft!5e0!3m2!1sen!2ske!4v1785864623507!5m2!1sen!2ske" width="600" height="450" style="border:0;" allowfullscreen="" loading="lazy" referrerpolicy="strict-origin-when-cross-origin"></iframe>

*/

/*

<iframe
            title="The Nordic Loft location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.!2d36.7189891!3d-1.3171286!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x182f1bdf0e6dface%3A0x86dc31d2ef959241!2sThe%20Nordic%20Loft!5e0!3m2!1sen!2ske!4v1700000000000!5m2!1sen!2ske"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />


*/

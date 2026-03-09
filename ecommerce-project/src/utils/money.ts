export function formatMoney(amountCents: number) {
      // There are several ways to solve this. This is one example:
    // - Switch the negative number to positive using * -1.
    // - Put the negative sign at the front of the result
   if (amountCents < 0) {
      amountCents = amountCents * -1;
      return (`-$${(amountCents / 100).toFixed(2)}`) 
   }

   return (`$${(amountCents / 100).toFixed(2)}`) 
}
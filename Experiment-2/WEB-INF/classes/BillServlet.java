import java.io.*;
import javax.servlet.*;
import javax.servlet.http.*;

public class BillServlet extends HttpServlet {

    public void doPost(HttpServletRequest request,
                       HttpServletResponse response)
                       throws ServletException, IOException {

        response.setContentType("text/html");

        PrintWriter out = response.getWriter();

        double amount = Double.parseDouble(request.getParameter("amount"));

        double discount = 0;
        double finalBill = 0;

        if (amount > 500) {
            discount = amount * 0.30;
        }
        else if (amount > 200) {
            discount = amount * 0.20;
        }
        else if (amount > 100) {
            discount = amount * 0.10;
        }

        finalBill = amount - discount;

        out.println("<html><body>");

        out.println("<h2>Grocery Bill Details</h2>");

        out.println("<table border='1' cellpadding='10'>");

        out.println("<tr>");
        out.println("<th>Total Amount</th>");
        out.println("<td>" + amount + "</td>");
        out.println("</tr>");

        out.println("<tr>");
        out.println("<th>Discount</th>");
        out.println("<td>" + discount + "</td>");
        out.println("</tr>");

        out.println("<tr>");
        out.println("<th>Final Bill</th>");
        out.println("<td>" + finalBill + "</td>");
        out.println("</tr>");

        out.println("</table>");

        out.println("</body></html>");
    }
}
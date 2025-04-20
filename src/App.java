import java.util.ArrayList;
import java.util.Scanner;

class Admin {

    private final String username = "admin1";
    private final String password = "23215";

    public void adminlogin(Scanner obj) {
        while (true) {
            System.out.println("-------------------------------------------------------------");
            System.out.println("|                       Admin Login                         |");
            System.out.println("-------------------------------------------------------------");
            System.out.print("                Enter your username:");
            obj.nextLine();
            String USERNAME = obj.nextLine();
            System.out.print("                Enter your password:");
            String PASSWORD = obj.nextLine();
            if (USERNAME.equals(username) && PASSWORD.equals(password)) {
                adminpage(obj);
                break;
            } else {
                System.out.println("\n             Invalid username or password!!!");
                return;
            }
        }
    }

    public void adminpage(Scanner obj) {
        while (true) {
            System.out.println("-------------------------------------------------------------");
            System.out.println("|                       Admin panel                         |");
            System.out.println("-------------------------------------------------------------");
            System.out.println("|                    1. Add Car                             |");
            System.out.println("|                    2. Remove Car                          |");
            System.out.println("|                    3. Display cars                        |");
            System.out.println("|                    4. Display rented cars                 |");
            System.out.println("|                    5. Exit                                |");
            System.out.println("-------------------------------------------------------------");
            System.out.print("                       Choose an option(1-4):");
            int choice = obj.nextInt();
            obj.nextLine();
            Addcar addcar = new Addcar();
            Removecar removecar = new Removecar();
            Displaycars displaycars = new Displaycars();
            switch (choice) {
                case 1:
                    addcar.execute(obj);
                    break;
                case 2:
                    removecar.execute(obj);
                    break;
                case 3:
                    displaycars.execute(obj);
                    break;
                case 4:
                    User.rentcardetails(obj);
                    break;
                case 5:
                    return;
                default:
                    System.out.println(" Invalid option selected");
            }
        }
    }
}

abstract class Caroperations {

    protected static ArrayList<Car> carlist = new ArrayList<>();

    abstract void execute(Scanner obj);
}

class Addcar extends Caroperations {

    public void execute(Scanner obj) {
        System.out.println("-------------------------------------------------------------");
        System.out.println("|                       Add Car                             |");
        System.out.println("-------------------------------------------------------------");
        System.out.print("                   Enter car model:");
        String model = obj.nextLine();
        System.out.print("                   Enter car ID:");
        int id = obj.nextInt();
        obj.nextLine();
        System.out.print("                   Enter cost per day:");
        int cost = obj.nextInt();
        obj.nextLine();
        System.out.print("                   Car added Successfully...");
        System.out.println("");
        Car newcar = new Car(model, id, cost);
        carlist.add(newcar);

        System.out.println("-------------------------------------------------------------");
        System.out.println("                   Added car details:-");
        System.out.println("                   Car model : " + model);
        System.out.println("                   Car id : " + id);
        System.out.println("                   Cost per day : $" + cost);
        System.out.println("-------------------------------------------------------------");
        System.out.print(" Press any key to go back...");
        obj.nextLine();
    }
}

class Removecar extends Caroperations {

    public void execute(Scanner obj) {
        System.out.println("-------------------------------------------------------------");
        System.out.println("|                       Remove Car                          |");
        System.out.println("-------------------------------------------------------------");
        if (carlist.isEmpty()) {
            System.out.println(" No cars available to remove!");
        } else {
            System.out.print("                  Enter car ID to remove:");
            int id = obj.nextInt();
            boolean found = false;
            for (int i = 0; i < carlist.size(); i++) {
                if (carlist.get(i).getCarid() == id) {
                    carlist.remove(i);
                    found = true;
                    break;
                }
            }
            if (found) {
                System.out.println("  Car with id " + id + " is removed!!!");
            } else {
                System.out.println("  Car with id " + id + " is not found");
            }
        }
    }
}

interface Useroperations {

    void userlogin(Scanner obj);

    void usersignup(Scanner obj);

    void userpage(Scanner obj);

    void rentacar(Scanner obj);

    void returncar(Scanner obj);

}

class User implements Useroperations {

    private static ArrayList<String> usernames = new ArrayList<>();
    private static ArrayList<String> passwords = new ArrayList<>();
    private static ArrayList<Car> rentedcars = new ArrayList<>();
    private static ArrayList<Customer> customers = new ArrayList<>();
    private static ArrayList<Integer> rentdays = new ArrayList<>();
    private static ArrayList<Double> totalcost = new ArrayList<>();
    private boolean isloggedin = false;
    private String loggedinusername = "";

    public void userpanel(Scanner obj) {
        CARRENTALSYSTEM homepage = new CARRENTALSYSTEM();
        boolean exit = false;
        while (!exit) {
            System.out.println("-------------------------------------------------------------");
            System.out.println("|                        User Panel                         |");
            System.out.println("-------------------------------------------------------------");
            System.out.println("|           1. Login          |           2. Sign up        |");
            System.out.println("-------------------------------------------------------------");
            System.out.println("|                          3. Exit                          |");
            System.out.println("-------------------------------------------------------------");
            System.out.print("                      Choose an option(1-3):");
            int USERCHOICE = obj.nextInt();
            obj.nextLine();

            switch (USERCHOICE) {
                case 1:
                    userlogin(obj);
                    if (!isloggedin) {
                        System.out.println("           You must sign up before login!!!");
                    }
                    break;
                case 2:
                    usersignup(obj);
                    break;
                case 3:
                    return;
                default:
                    System.out.println(" Invalid option selected...");
            }
        }
    }

    public void userlogin(Scanner obj) {
        while (true) {
            System.out.println("-------------------------------------------------------------");
            System.out.println("|                        User login                         |");
            System.out.println("-------------------------------------------------------------");
            System.out.print("                Enter your username:");
            String username = obj.nextLine();
            System.out.print("                Enter your password:");
            String password = obj.nextLine();
            for (int i = 0; i < usernames.size(); i++) {
                if (usernames.get(i).equals(username) && passwords.get(i).equals(password)) {
                    System.out.println(" Login successfull...");
                    isloggedin = true;
                    loggedinusername = username;
                    userpage(obj);
                    return;
                }
            }
            System.out.println("              Invalid username or password!!!");
            System.out.print("               Press any key to go back...");
            obj.nextLine();
            return;
        }
    }

    public void usersignup(Scanner obj) {
        while (true) {
            System.out.println("-------------------------------------------------------------");
            System.out.println("|                       Create an account                   |");
            System.out.println("-------------------------------------------------------------");
            System.out.print("                Enter your username:");
            String username = obj.nextLine();
            System.out.print("                Enter your password:");
            String password = obj.nextLine();
            usernames.add(username);
            passwords.add(password);
            System.out.println("              Account created successfully");
            System.out.print("                Press any key to go back...");
            obj.nextLine();
            return;
        }
    }

    public void userpage(Scanner obj) {

        while (true) {
            System.out.println("-------------------------------------------------------------");
            System.out.println("|                    User Page                              |");
            System.out.println("-------------------------------------------------------------");
            System.out.println("|                    1. Rent a Car                          |");
            System.out.println("|                    2. Return a Car                        |");
            System.out.println("|                    3. Display Available Cars              |");
            System.out.println("|                    4. Sign out                            |");
            System.out.println("-------------------------------------------------------------");
            System.out.print("                       Choose an option(1-4):");
            int choice1 = obj.nextInt();
            obj.nextLine();
            Displaycars displaycars = new Displaycars();
            switch (choice1) {
                case 1:
                    rentacar(obj);
                    break;
                case 2:
                    returncar(obj);
                    break;
                case 3:
                    displaycars.execute(obj);
                    break;
                case 4:
                    return;
                default:
                    System.out.println(" Invalid option selected: ");
            }
        }
    }

    public void rentacar(Scanner obj) {

        if (Addcar.carlist.isEmpty()) {
            System.out.println(" No cars available!");
            return;
        }
        System.out.println("-------------------------------------------------------------");
        System.out.println("|                       Rent a car                          |");
        System.out.println("-------------------------------------------------------------");
        System.out.print("                Enter car id to rent:");
        int CARID = obj.nextInt();
        obj.nextLine();
        boolean carfound = false;
        for (int i = 0; i < Addcar.carlist.size(); i++) {
            if (Addcar.carlist.get(i).getCarid() == CARID) {
                carfound = true;
                System.out.print("                Enter your name:");
                String customername = obj.nextLine();
                System.out.print("                Enter your id:");
                int customerid = obj.nextInt();
                obj.nextLine();
                System.out.print("                Enter your mobile number:");
                String mobilenumber = obj.nextLine();

                int rentdays;
                while (true) {
                    System.out.print("                Enter the number of days you want to rent:");
                    rentdays = obj.nextInt();
                    obj.nextLine();
                    if (rentdays > 0 && rentdays <= 60) {
                        break;
                    } else {
                        System.out.println(
                                "                Invalid input! You can rent a car for a maximum of 60 days...");
                    }
                }
                Car rentedcar = Addcar.carlist.get(i);
                double totalcost = rentedcar.getCarcost() * rentdays;
                rentedcars.add(rentedcar);

                customers.add(new Customer(customername, customerid, mobilenumber));
                User.rentdays.add(rentdays);
                User.totalcost.add(totalcost);
                Addcar.carlist.remove(i);
                System.out.println("-------------------------------------------------------------");
                System.out.println("                Car Rented Successfully!");
                System.out.println("                Name: " + customername);
                System.out.println("                User ID: " + customerid);
                System.out.println("                Mobile: " + mobilenumber);
                System.out.println("                Car Model: " + rentedcar.getCarmodel());
                System.out.println("                Rent Duration: " + rentdays + " days");
                System.out.println("                Total Cost: $" + totalcost);
                System.out.println("-------------------------------------------------------------");
                System.out.print("                Press any key to go back...");
                obj.nextLine();
                return;
            }
        }
        if (!carfound) {
            System.out.println(" Invalid car id or car is already in rent!!!");
        }
    }

    public void returncar(Scanner obj) {
        if (rentedcars.isEmpty()) {
            System.out.println(" No cars are currently rented.");
            return;
        }

        System.out.println("-------------------------------------------------------------");
        System.out.println("|                      Return Car                           |");
        System.out.println("-------------------------------------------------------------");
        System.out.print("                Enter the Car ID to return: ");
        int carIdToReturn = obj.nextInt();
        obj.nextLine();
        System.out.print("                Enter your Customer ID: ");
        int customerIdToReturn = obj.nextInt();
        obj.nextLine();
        boolean carFound = false;
        for (int i = 0; i < rentedcars.size(); i++) {
            if (rentedcars.get(i).getCarid() == carIdToReturn
                    && customers.get(i).getCustomerid() == customerIdToReturn) {
                carFound = true;
                Car returnedCar = rentedcars.remove(i);
                Customer returningCustomer = customers.remove(i);
                rentdays.remove(i);
                totalcost.remove(i);

                Addcar.carlist.add(returnedCar);
                System.out.println("      Car with ID " + carIdToReturn + " has been returned successfully by "
                        + returningCustomer.getCustomername() + ".");
                System.out.print("                Press any key to go back...");
                obj.nextLine();
                return;
            }
        }

        if (!carFound) {
            System.out.println("  Invalid Car ID or Customer ID! Please check your inputs.");
            System.out.print("                Press any key to go back...");
            obj.nextLine();
        }
    }

    public static void rentcardetails(Scanner obj) {
        System.out.println("-------------------------------------------------------------");
        System.out.println("|                   Rented car details                      |");
        System.out.println("-------------------------------------------------------------");
        if (rentedcars.isEmpty()) {
            System.out.println(" No cars are currently rented!!!");
        } else {
            for (int i = 0; i < rentedcars.size(); i++) {
                Car car = rentedcars.get(i);
                Customer customer = customers.get(i);
                System.out.println("-------------------------------------------------------------");
                System.out.println("                Car id: " + car.getCarid());
                System.out.println("                Car model: " + car.getCarmodel());
                System.out.println("                Rented by: " + customer.getCustomername());
                System.out.println("                Customer id: " + customer.getCustomerid());
                System.out.println("                Rent duration: " + rentdays.get(i) + " days");
                System.out.println("                Total cost: " + totalcost.get(i));
                System.out.println("-------------------------------------------------------------");
            }
            System.out.print("                Press any key to go back...");
            obj.nextLine();
        }
    }
}

class Car {

    private String carmodel;
    private int carid;
    private int carcost;

    public Car(String carmodel, int carid, int carcost) {
        this.carmodel = carmodel;
        this.carid = carid;
        this.carcost = carcost;
    }

    public String getCarmodel() {
        return carmodel;
    }

    public int getCarid() {
        return carid;
    }

    public int getCarcost() {
        return carcost;
    }
}

class Customer {
    private String customername;
    private int customerid;
    private String mobilenumber;

    public Customer(String customername, int customerid, String mobilenumber) {
        this.customername = customername;
        this.customerid = customerid;
        this.mobilenumber = mobilenumber;
    }

    public String getCustomername() {
        return customername;
    }

    public int getCustomerid() {
        return customerid;
    }

    public String getMobilenumber() {
        return mobilenumber;
    }
}

class Displaycars extends Caroperations {

    void execute(Scanner obj) {
        System.out.println("-------------------------------------------------------------");
        System.out.println("|                   Available Cars                          |");
        System.out.println("-------------------------------------------------------------");
        if (carlist.isEmpty()) {
            System.out.println(" No cars available!!! ");
        } else {
            for (int i = 0; i < carlist.size(); i++) {
                Car car = carlist.get(i);
                System.out.println("|-----------------------------------------------------------|");
                System.out.println(" " + (i + 1) + "." + "  Car ID: " + car.getCarid());
                System.out.println("     Car Model: " + car.getCarmodel());
                System.out.println("     Cost per day: $" + car.getCarcost());
                System.out.println("|-----------------------------------------------------------|");
            }
        }
        System.out.print(" Press any key to go back...");
        obj.nextLine();
    }
}

class About {

    public void aboutdevelopers(Scanner obj) {
        System.out.println("-----------------------------------------------------------------");
        System.out.println("|                       About Developers                        |");
        System.out.println("-----------------------------------------------------------------");
        System.out.println("|                    Name: Syed Ahmad Galib                     |");
        System.out.println("|                    ID: 232-15-272                             |");
        System.out.println("|                    Department of CSE                          |");
        System.out.println("|                    Daffodil International University          |");
        System.out.println("-----------------------------------------------------------------");
        System.out.println("|                    Name: Modhusudon Roy                       |");
        System.out.println("|                    ID: 232-15-687                             |");
        System.out.println("|                    Department of CSE                          |");
        System.out.println("|                    Daffodil International University          |");
        System.out.println("-----------------------------------------------------------------");
        System.out.println("|                    Name: Sagor Das                            |");
        System.out.println("|                    ID: 232-15-294                             |");
        System.out.println("|                    Department of CSE                          |");
        System.out.println("|                    Daffodil International University          |");
        System.out.println("-----------------------------------------------------------------");
        obj.nextLine();
        System.out.print(" Press any key to go back...");
        obj.nextLine();
    }
}

class CARRENTALSYSTEM {

    public static void main(String[] args) {
        Scanner obj = new Scanner(System.in);
        while (true) {
            System.out.println("-------------------------------------------------------------");
            System.out.println("|               CAR RENTAL MANAGEMENT SYSTEM                |");
            System.out.println("-------------------------------------------------------------");
            System.out.println("|        1. Admin Login         |        2. User panel      |");
            System.out.println("-------------------------------------------------------------");
            System.out.println("|      3. About Developers      |          4. Exit          |");
            System.out.println("-------------------------------------------------------------");
            System.out.print("                   Choose an option(1-4):");

            int choice = obj.nextInt();
            Admin admin = new Admin();
            User user = new User();
            About aboutdevelopers = new About();
            switch (choice) {
                case 1:
                    admin.adminlogin(obj);
                    break;
                case 2:
                    user.userpanel(obj);
                    break;
                case 3:
                    aboutdevelopers.aboutdevelopers(obj);
                    break;
                case 4:
                    System.out.println("            |------------------------------------|");
                    System.out.println("            |Thank you for choosing our system...|");
                    System.out.println("            |------------------------------------|");
                    return;
                default:
                    System.out.println(" Invalid option selected.");
                    break;
            }
        }
    }
}
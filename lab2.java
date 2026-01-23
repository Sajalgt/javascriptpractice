import java.util.Scanner;

class LinearSort {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = sc.nextInt();
        int[] a = new int[n];

        for (int i = 0; i < n; i++)
            a[i] = sc.nextInt();

        int max = a[0];
        for (int i = 1; i < n; i++)
            if (a[i] > max) max = a[i];

        int[] c = new int[max + 1];

        for (int i = 0; i < n; i++)
            c[a[i]]++;

        for (int i = 0; i <= max; i++)
            while (c[i]-- > 0)
                System.out.print(i + " ");

        sc.close();
    }
}



                                                //QUICK SORT//IMPORTANT//5MARK//
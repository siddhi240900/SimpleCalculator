import java.awt.Desktop;
import java.io.IOException;
import java.net.URI;
import java.nio.file.Files;
import java.nio.file.Path;

/**
 * Simple Calculator Java launcher.
 * It checks the project files and opens the calculator in the default browser.
 */
public final class SimpleCalculator {
    private static final Path CALCULATOR_PAGE = Path.of("web", "index.html").toAbsolutePath().normalize();

    private SimpleCalculator() {
        // Prevents creating an object from this utility class.
    }

    public static void main(String[] args) {
        try {
            validateRequiredFiles();
            openCalculator();
            System.out.println("Simple Calculator opened successfully.");
        } catch (IOException | UnsupportedOperationException exception) {
            System.err.println("Could not open the calculator: " + exception.getMessage());
            System.err.println("Open this file manually: " + CALCULATOR_PAGE);
        }
    }

    private static void validateRequiredFiles() throws IOException {
        Path webFolder = CALCULATOR_PAGE.getParent();
        Path styleFile = webFolder.resolve("calculator.css");
        Path scriptFile = webFolder.resolve("calculator.js");

        if (!Files.isRegularFile(CALCULATOR_PAGE) || !Files.isRegularFile(styleFile) || !Files.isRegularFile(scriptFile)) {
            throw new IOException("Required web files are missing. Keep SimpleCalculator.java beside the web folder.");
        }
    }

    private static void openCalculator() throws IOException {
        if (!Desktop.isDesktopSupported() || !Desktop.getDesktop().isSupported(Desktop.Action.BROWSE)) {
            throw new UnsupportedOperationException("Desktop browser opening is not supported on this computer");
        }
        URI pageAddress = CALCULATOR_PAGE.toUri();
        Desktop.getDesktop().browse(pageAddress);
    }
}

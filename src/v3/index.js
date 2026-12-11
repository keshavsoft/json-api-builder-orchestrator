import path from "node:path";
import createFolders from "json-api-builder-create-folders";
import createFiles from "json-api-builder-create-files";
import insertContent from "json-api-builder-insert-content";
import hookRoutes from "json-api-builder-alter-content";
import buildApp from "json-api-builder-create-app";
import { createFileSyncEndpoint, createEndpoints } from "json-api-builder-create-endpoints";
import { validateConfiguration, verifyGeneratedApp } from "json-api-builder-validation";

function build({ tree, outputRoot, clientRoot, templatePath, sourceRoot }) {
    // validateConfiguration({ ...options, clientRoot });
    // createFolders({ clientRoot, outputRoot });
    // createFiles({ clientRoot, outputRoot });
    // insertContent({ clientRoot, outputRoot });
    // hookRoutes({ clientRoot, outputRoot });
    // buildApp({ clientRoot, outputRoot });

    createFolders({ tree, outputRoot });
    createFiles({ tree, outputRoot });
    insertContent({ tree, outputRoot, templatePath });
    hookRoutes({ tree, outputRoot, sourceRoot });
    buildApp({ clientRoot, outputRoot });

    createFileSyncEndpoint({ clientRoot, outputRoot });
    createEndpoints({ clientRoot, outputRoot });

    // const validation = verifyGeneratedApp({ clientRoot, outputRoot });
    return {
        outputRoot,
        appPath: path.join(outputRoot, "app.js")
    };
}

export default build;
